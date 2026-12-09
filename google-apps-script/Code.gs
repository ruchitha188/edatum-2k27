/**
 * @OnlyCurrentDoc
 *
 * ============================================================================
 * EDATUM 2K27 – STRIDES: Google Sheets Registration Backend (Google Apps Script)
 * ============================================================================
 * 
 * Host Institution: Pragati University (NAAC A+ Accredited)
 * Department of CSE (Data Science)
 * Presented by: PATHUB (Pragati Advanced Technology Hub) & SDS
 * 
 * SPREADSHEET TABS MANAGED AUTOMATICALLY:
 * 1. DATA VISTA       - Complete registration details for DATA VISTA participants & teams
 * 2. DATA GLIMPSE     - Complete registration details for DATA GLIMPSE participants & teams
 * 3. DATA NEXUS       - Complete registration details for DATA NEXUS participants & teams
 * 4. REGISTRATIONS    - Master overview of all registrations
 * 5. TEAM_MEMBERS     - Itemized team member profiles with registered events
 * 6. EVENT_SELECTIONS - Contest-by-contest summary log
 * 
 * SETUP INSTRUCTIONS:
 * 1. Create a new Google Spreadsheet at https://sheets.new
 * 2. Name the sheet: "EDATUM 2K27 Registrations - STRIDES"
 * 3. In the menu, go to: Extensions > Apps Script
 * 4. Delete any code in the editor and paste this entire file.
 * 5. Click "Save" (disk icon).
 * 6. Click "Deploy" > "New deployment".
 * 7. Click the gear icon next to "Select type" and choose "Web app".
 * 8. Configuration:
 *    - Description: "EDATUM 2K27 Registration Endpoint v1"
 *    - Execute as: "Me (your-email@gmail.com)"
 *    - Who has access: "Anyone" (crucial for web forms)
 * 9. Click "Deploy". Grant permissions if prompted.
 * 10. Copy the generated "Web App URL" (ends in /exec).
 * 11. Add it to your project's .env.local file:
 *     GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/.../exec
 * ============================================================================
 */

// Tab Names & Limits
const TAB_REGISTRATIONS = "REGISTRATIONS";
const TAB_TEAM_MEMBERS = "TEAM_MEMBERS";
const TAB_EVENT_SELECTIONS = "EVENT_SELECTIONS";
const MAX_REGISTRATIONS_PER_EVENT = 100;
const OFFICIAL_EVENTS = ["DATA VISTA", "DATA GLIMPSE", "DATA NEXUS"];

/**
 * Handle incoming POST requests from the website
 */
function doPost(e) {
  // Concurrency lock to prevent race conditions
  const lock = LockService.getScriptLock();
  
  try {
    // Wait up to 30 seconds for other concurrent requests to complete
    lock.waitLock(30000);

    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({
        success: false,
        error: "Missing request payload."
      }, 400);
    }

    let payload;
    try {
      payload = JSON.parse(e.postData.contents);
    } catch (parseErr) {
      return jsonResponse({
        success: false,
        error: "Malformed JSON payload."
      }, 400);
    }

    // Server-Side Input Validation
    const validationError = validatePayload(payload);
    if (validationError) {
      return jsonResponse({
        success: false,
        error: validationError
      }, 400);
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    ensureTabsAndHeaders(ss);

    const regSheet = ss.getSheetByName(TAB_REGISTRATIONS);
    const teamSheet = ss.getSheetByName(TAB_TEAM_MEMBERS);
    const eventSheet = ss.getSheetByName(TAB_EVENT_SELECTIONS);

    // Sanitize values
    const fullName = sanitizeString(payload.fullName);
    const rollNumber = sanitizeString(payload.rollNumber).toUpperCase();
    const email = sanitizeString(payload.email).toLowerCase();
    const phone = sanitizeString(payload.phone);
    const college = sanitizeString(payload.college);
    const department = sanitizeString(payload.department || "CSE (Data Science)");
    const yearOfStudy = sanitizeString(payload.yearOfStudy || "3rd Year");
    const section = sanitizeString(payload.section || "A").toUpperCase();
    const state = sanitizeString(payload.state || "Andhra Pradesh");
    const registrationType = sanitizeString(payload.registrationType || "Individual");
    const teamName = registrationType === "Team" ? sanitizeString(payload.teamName || "Team " + fullName) : "N/A";
    const selectedEvents = Array.isArray(payload.selectedEvents) ? payload.selectedEvents : [];

    // Enforce 100-registration cap per competition (inside LockService lock)
    const currentCounts = getEventCounts(ss);
    const fullEvents = selectedEvents.filter(function(eventName) {
      return (currentCounts[eventName] || 0) >= MAX_REGISTRATIONS_PER_EVENT;
    });

    if (fullEvents.length > 0) {
      return jsonResponse({
        success: false,
        code: "EVENT_FULL",
        fullEvents: fullEvents,
        eventCounts: currentCounts,
        maxPerEvent: MAX_REGISTRATIONS_PER_EVENT,
        error: "Registration limit of " + MAX_REGISTRATIONS_PER_EVENT + " reached for: " + fullEvents.join(", ") + "."
      }, 409);
    }

    // Duplicate Check: Check if this email is already registered in any selected competition sheet
    const duplicateEvent = checkDuplicateInEventSheets(ss, email, selectedEvents);
    if (duplicateEvent) {
      return jsonResponse({
        success: false,
        error: "A registration with this email address already exists for " + duplicateEvent + "."
      }, 409);
    }

    const timestamp = new Date();
    const formattedTimestamp = Utilities.formatDate(timestamp, "Asia/Kolkata", "yyyy-MM-dd HH:mm:ss");

    // Build readable Team Members summary for per-event sheets
    let teamMembersSummary = "N/A";
    if (registrationType === "Team" && Array.isArray(payload.teamMembers) && payload.teamMembers.length > 0) {
      teamMembersSummary = payload.teamMembers
        .filter(function(m) { return m && m.name; })
        .map(function(m, idx) {
          const mName = sanitizeString(m.name);
          const mRoll = sanitizeString(m.rollNumber || "").toUpperCase();
          const mSec = sanitizeString(m.section || section).toUpperCase();
          const mEmail = sanitizeString(m.email).toLowerCase();
          const mPhone = sanitizeString(m.phone);
          const mDept = sanitizeString(m.department || department);
          const mCollege = sanitizeString(m.college || college);
          return (idx + 1) + ". " + mName + " (" + mRoll + ", Sec " + mSec + ") - " + mEmail + ", " + mPhone + " [" + mDept + ", " + mCollege + "]";
        })
        .join(" | ");
    }

    // 1. SAVE TO DEDICATED PER-EVENT SHEETS (DATA VISTA, DATA GLIMPSE, DATA NEXUS)
    selectedEvents.forEach(function(eventName) {
      const targetSheet = ss.getSheetByName(eventName);
      if (targetSheet) {
        targetSheet.appendRow([
          formattedTimestamp,
          registrationType,
          teamName,
          fullName,
          rollNumber,
          email,
          phone,
          college,
          department,
          yearOfStudy,
          section,
          state,
          teamMembersSummary
        ]);
      }
    });

    // 2. SAVE TO MASTER TAB: REGISTRATIONS
    regSheet.appendRow([
      formattedTimestamp,
      registrationType,
      teamName,
      fullName,
      rollNumber,
      email,
      phone,
      college,
      department,
      yearOfStudy,
      section,
      state,
      selectedEvents.join(", ")
    ]);

    // 3. SAVE TO MASTER TAB: TEAM MEMBERS (if Team Registration)
    if (registrationType === "Team" && Array.isArray(payload.teamMembers)) {
      payload.teamMembers.forEach(function(member, idx) {
        if (member && member.name) {
          teamSheet.appendRow([
            selectedEvents.join(", "),
            teamName,
            "Member " + (idx + 1),
            sanitizeString(member.name),
            sanitizeString(member.rollNumber || "").toUpperCase(),
            sanitizeString(member.email).toLowerCase(),
            sanitizeString(member.phone),
            sanitizeString(member.college || college),
            sanitizeString(member.department || department),
            sanitizeString(member.section || section).toUpperCase()
          ]);
        }
      });
    }

    // 4. SAVE TO LOG TAB: EVENT SELECTIONS
    selectedEvents.forEach(function(eventName) {
      eventSheet.appendRow([
        eventName,
        registrationType,
        registrationType === "Team" ? teamName : fullName,
        rollNumber,
        section,
        email,
        phone,
        college,
        formattedTimestamp
      ]);
    });

    // Flush changes to ensure data is permanently written before returning success
    SpreadsheetApp.flush();

    selectedEvents.forEach(function(eventName) {
      currentCounts[eventName] = (currentCounts[eventName] || 0) + 1;
    });

    return jsonResponse({
      success: true,
      timestamp: formattedTimestamp,
      registrationType: registrationType,
      participantName: fullName,
      rollNumber: rollNumber,
      section: section,
      teamName: teamName,
      selectedEvents: selectedEvents,
      eventCounts: currentCounts,
      maxPerEvent: MAX_REGISTRATIONS_PER_EVENT,
      message: "Registration successfully recorded in Google Sheets."
    }, 200);

  } catch (err) {
    return jsonResponse({
      success: false,
      error: "Spreadsheet write failed: " + err.toString()
    }, 500);
  } finally {
    lock.releaseLock();
  }
}

/**
 * Handle GET requests for health-check and live per-event registration counts
 */
function doGet(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const eventCounts = getEventCounts(ss);

  return jsonResponse({
    status: "online",
    service: "EDATUM 2K27 Registration Endpoint",
    institution: "Pragati University",
    department: "Department of CSE (Data Science)",
    maxPerEvent: MAX_REGISTRATIONS_PER_EVENT,
    eventCounts: eventCounts,
    timestamp: new Date().toISOString()
  }, 200);
}

/**
 * Count registrations per competition from each dedicated competition sheet
 */
function getEventCounts(ss) {
  const counts = {};
  OFFICIAL_EVENTS.forEach(function(ev) {
    const sheet = ss ? ss.getSheetByName(ev) : null;
    counts[ev] = sheet ? Math.max(0, sheet.getLastRow() - 1) : 0;
  });

  return counts;
}

/**
 * Validate incoming payload server-side
 */
function validatePayload(data) {
  const allowedSections = ["A", "B", "C", "D", "E", "F"];
  if (!data.fullName || typeof data.fullName !== "string" || data.fullName.trim().length === 0) {
    return "Full name is required.";
  }
  if (!data.rollNumber || typeof data.rollNumber !== "string" || data.rollNumber.trim().length === 0) {
    return "Roll number is required.";
  }
  if (!data.section || allowedSections.indexOf(data.section.toString().trim().toUpperCase()) === -1) {
    return "A valid section (A to F) is required.";
  }
  if (!data.email || typeof data.email !== "string" || !data.email.includes("@")) {
    return "A valid email address is required.";
  }
  if (!data.phone || typeof data.phone !== "string" || data.phone.trim().length < 10) {
    return "A valid 10-digit mobile number is required.";
  }
  if (!data.college || typeof data.college !== "string" || data.college.trim().length === 0) {
    return "College/University name is required.";
  }
  if (!Array.isArray(data.selectedEvents) || data.selectedEvents.length === 0) {
    return "At least one competition must be selected.";
  }
  if (data.registrationType === "Team") {
    if (!data.teamName || typeof data.teamName !== "string" || data.teamName.trim().length === 0) {
      return "Team name is required for team registration.";
    }
  }
  return null;
}

/**
 * Sanitize strings to prevent formula injection in Google Sheets
 */
function sanitizeString(str) {
  if (typeof str !== "string") return "";
  let clean = str.trim();
  // Prevent CSV / Formula Injection (=, +, -, @)
  if (clean.startsWith("=") || clean.startsWith("+") || clean.startsWith("-") || clean.startsWith("@")) {
    clean = "'" + clean;
  }
  return clean;
}

/**
 * Check if the email is already registered inside any of the selected competition sheets
 */
function checkDuplicateInEventSheets(ss, email, selectedEvents) {
  for (let k = 0; k < selectedEvents.length; k++) {
    const eventName = selectedEvents[k];
    const sheet = ss.getSheetByName(eventName);
    if (!sheet) continue;

    const data = sheet.getDataRange().getValues();
    if (data.length <= 1) continue;

    const headers = data[0].map(function(h) { return (h || "").toString().trim(); });
    const emailCol = headers.indexOf("Email Address") !== -1 ? headers.indexOf("Email Address") : 5;

    for (let i = 1; i < data.length; i++) {
      const rowEmail = (data[i][emailCol] || "").toString().toLowerCase().trim();
      if (rowEmail === email) {
        return eventName;
      }
    }
  }
  return null;
}

/**
 * Optional one-click setup helper:
 * Select "setupSheets" in the Apps Script toolbar and click "Run"
 * to authorize the script and create the 3 spreadsheet tabs immediately.
 */
function setupSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  ensureTabsAndHeaders(ss);
}

/**
 * Automatically create and format the 3 tabs if not present
 */
function ensureTabsAndHeaders(ss) {
  // DEDICATED PER-EVENT TABS: DATA VISTA, DATA GLIMPSE, DATA NEXUS
  const eventTabColors = {
    "DATA VISTA": "#0879DB",
    "DATA GLIMPSE": "#0284C7",
    "DATA NEXUS": "#061B69"
  };

  OFFICIAL_EVENTS.forEach(function(eventName) {
    let sheet = ss.getSheetByName(eventName);
    if (!sheet) {
      sheet = ss.insertSheet(eventName);
      const headers = [
        "Timestamp",
        "Registration Type",
        "Team Name",
        "Participant / Team Leader",
        "Roll Number",
        "Email Address",
        "Mobile Number",
        "College / University",
        "Department",
        "Year of Study",
        "Section",
        "State",
        "Team Members Details"
      ];
      formatHeaderRow(sheet, headers, eventTabColors[eventName] || "#061B69");
    }
  });

  // MASTER TAB: REGISTRATIONS
  let regSheet = ss.getSheetByName(TAB_REGISTRATIONS);
  if (!regSheet) {
    regSheet = ss.insertSheet(TAB_REGISTRATIONS);
    const headers = [
      "Timestamp",
      "Registration Type",
      "Team Name",
      "Participant / Team Leader",
      "Roll Number",
      "Email Address",
      "Mobile Number",
      "College / University",
      "Department",
      "Year of Study",
      "Section",
      "State",
      "Selected Events"
    ];
    formatHeaderRow(regSheet, headers, "#061B69");
  }

  // MASTER TAB: TEAM MEMBERS
  let teamSheet = ss.getSheetByName(TAB_TEAM_MEMBERS);
  if (!teamSheet) {
    teamSheet = ss.insertSheet(TAB_TEAM_MEMBERS);
    const headers = [
      "Selected Events",
      "Team Name",
      "Member Designation",
      "Member Full Name",
      "Member Roll Number",
      "Member Email",
      "Member Phone",
      "Member College",
      "Member Department",
      "Member Section"
    ];
    formatHeaderRow(teamSheet, headers, "#0879DB");
  }

  // LOG TAB: EVENT SELECTIONS
  let eventSheet = ss.getSheetByName(TAB_EVENT_SELECTIONS);
  if (!eventSheet) {
    eventSheet = ss.insertSheet(TAB_EVENT_SELECTIONS);
    const headers = [
      "Competition Name",
      "Registration Type",
      "Participant / Team",
      "Roll Number",
      "Section",
      "Contact Email",
      "Contact Phone",
      "College / University",
      "Registration Date"
    ];
    formatHeaderRow(eventSheet, headers, "#0B2485");
  }
}

/**
 * Helper to format header rows with background color and frozen top row
 */
function formatHeaderRow(sheet, headers, bgColor) {
  sheet.appendRow(headers);
  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setBackground(bgColor);
  headerRange.setFontColor("#FFFFFF");
  headerRange.setFontWeight("bold");
  headerRange.setFontSize(10);
  headerRange.setWrap(false);
  sheet.setFrozenRows(1);
}

/**
 * Return formatted JSON response with CORS headers
 */
function jsonResponse(data, statusCode) {
  const output = ContentService.createTextOutput(JSON.stringify(data));
  output.setMimeType(ContentService.MimeType.JSON);
  return output;
}
