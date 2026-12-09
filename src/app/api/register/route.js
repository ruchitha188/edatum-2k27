import { NextResponse } from "next/server";

/**
 * EDATUM 2K27 – STRIDES
 * Registration API Route (Server-Side Proxy to Google Sheets via Google Apps Script)
 * 
 * Enforces the critical rule:
 * "Do not show successful registration unless data has actually been saved to Google Sheets."
 */

export const dynamic = "force-dynamic";

const MAX_REGISTRATIONS_PER_EVENT = 100;
const ALLOWED_EVENTS = ["DATA VISTA", "DATA GLIMPSE", "DATA NEXUS"];
const ALLOWED_SECTIONS = ["A", "B", "C", "D", "E", "F"];

export async function POST(request) {
  try {
    const body = await request.json();

    // 1. Basic Server-Side Validation
    const {
      fullName,
      rollNumber,
      email,
      phone,
      college,
      department,
      yearOfStudy,
      section,
      state,
      registrationType = "Individual",
      teamName,
      teamMembers,
      selectedEvents,
    } = body;

    if (!fullName || typeof fullName !== "string" || !fullName.trim()) {
      return NextResponse.json(
        { success: false, error: "Full name is required." },
        { status: 400 }
      );
    }

    if (!rollNumber || typeof rollNumber !== "string" || !rollNumber.trim()) {
      return NextResponse.json(
        { success: false, error: "Roll number is required." },
        { status: 400 }
      );
    }

    const normalizedSection = (section || "").toString().trim().toUpperCase();
    if (!ALLOWED_SECTIONS.includes(normalizedSection)) {
      return NextResponse.json(
        { success: false, error: "Please select a valid section (A to F)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: "A valid email address is required." },
        { status: 400 }
      );
    }

    const cleanPhone = (phone || "").toString().replace(/[^0-9]/g, "");
    if (!cleanPhone || cleanPhone.length < 10) {
      return NextResponse.json(
        { success: false, error: "A valid 10-digit mobile number is required." },
        { status: 400 }
      );
    }

    if (!college || typeof college !== "string" || !college.trim()) {
      return NextResponse.json(
        { success: false, error: "College / University name is required." },
        { status: 400 }
      );
    }

    if (!Array.isArray(selectedEvents) || selectedEvents.length === 0) {
      return NextResponse.json(
        { success: false, error: "Please select at least one competition." },
        { status: 400 }
      );
    }

    const invalidEvents = selectedEvents.filter((ev) => !ALLOWED_EVENTS.includes(ev));
    if (invalidEvents.length > 0) {
      return NextResponse.json(
        { success: false, error: `Invalid competition selection: ${invalidEvents.join(", ")}` },
        { status: 400 }
      );
    }

    if (registrationType === "Team") {
      if (!teamName || typeof teamName !== "string" || !teamName.trim()) {
        return NextResponse.json(
          { success: false, error: "Team name is required for team registration." },
          { status: 400 }
        );
      }
      if (!Array.isArray(teamMembers) || teamMembers.length === 0) {
        return NextResponse.json(
          { success: false, error: "At least one additional team member is required for team registration." },
          { status: 400 }
        );
      }
      for (let i = 0; i < teamMembers.length; i++) {
        const m = teamMembers[i];
        if (!m.name || !m.name.trim()) {
          return NextResponse.json(
            { success: false, error: `Team Member ${i + 1} name is required.` },
            { status: 400 }
          );
        }
        if (!m.rollNumber || !m.rollNumber.trim()) {
          return NextResponse.json(
            { success: false, error: `Team Member ${i + 1} roll number is required.` },
            { status: 400 }
          );
        }
        const mSection = (m.section || "").toString().trim().toUpperCase();
        if (!ALLOWED_SECTIONS.includes(mSection)) {
          return NextResponse.json(
            { success: false, error: `Valid section (A-F) is required for Team Member ${i + 1} (${m.name}).` },
            { status: 400 }
          );
        }
        if (!m.email || !emailRegex.test(m.email)) {
          return NextResponse.json(
            { success: false, error: `Valid email is required for Team Member ${i + 1} (${m.name}).` },
            { status: 400 }
          );
        }
        const mPhone = (m.phone || "").toString().replace(/[^0-9]/g, "");
        if (!mPhone || mPhone.length < 10) {
          return NextResponse.json(
            { success: false, error: `Valid 10-digit mobile number is required for Team Member ${i + 1} (${m.name}).` },
            { status: 400 }
          );
        }
      }
    }

    // 2. Check for Google Apps Script Web App URL
    const googleScriptUrl =
      process.env.GOOGLE_SCRIPT_URL ||
      process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL;

    if (!googleScriptUrl || !googleScriptUrl.trim()) {
      // Per instructions: "Do not show successful registration unless data has actually been saved to Google Sheets."
      return NextResponse.json(
        {
          success: false,
          code: "GOOGLE_SHEETS_NOT_CONFIGURED",
          error:
            "Google Sheets backend is not configured. Missing GOOGLE_SCRIPT_URL in .env.local. Please follow the setup guide in google-apps-script/README.md to deploy the Google Apps Script and configure your deployment URL.",
        },
        { status: 503 }
      );
    }

    // 3. Forward to Google Apps Script Web App
    try {
      const scriptResponse = await fetch(googleScriptUrl.trim(), {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify({
          fullName: fullName.trim(),
          rollNumber: rollNumber.trim().toUpperCase(),
          email: email.trim().toLowerCase(),
          phone: cleanPhone,
          college: college.trim(),
          department: (department || "CSE (Data Science)").trim(),
          yearOfStudy: (yearOfStudy || "3rd Year").trim(),
          section: normalizedSection,
          state: (state || "Andhra Pradesh").trim(),
          registrationType,
          teamName: registrationType === "Team" ? teamName.trim() : "N/A",
          teamMembers: registrationType === "Team" ? teamMembers : [],
          selectedEvents,
        }),
        redirect: "follow",
      });

      if (!scriptResponse.ok) {
        const errorText = await scriptResponse.text();
        return NextResponse.json(
          {
            success: false,
            code: "GOOGLE_SHEETS_HTTP_ERROR",
            error: `Google Sheets endpoint responded with HTTP ${scriptResponse.status}: ${errorText || scriptResponse.statusText}`,
          },
          { status: 502 }
        );
      }

      const scriptData = await scriptResponse.json();

      if (!scriptData || scriptData.success !== true) {
        return NextResponse.json(
          {
            success: false,
            code: scriptData?.code || "GOOGLE_SHEETS_SAVE_REJECTED",
            fullEvents: scriptData?.fullEvents,
            eventCounts: scriptData?.eventCounts,
            maxPerEvent: scriptData?.maxPerEvent || MAX_REGISTRATIONS_PER_EVENT,
            error:
              scriptData?.error ||
              "Registration was rejected by the Google Sheets backend.",
          },
          { status: scriptData?.code === "EVENT_FULL" ? 409 : 400 }
        );
      }

      // Successfully saved to Google Sheets!
      return NextResponse.json(
        {
          success: true,
          timestamp: scriptData.timestamp,
          registrationType: scriptData.registrationType,
          participantName: scriptData.participantName,
          rollNumber: scriptData.rollNumber || rollNumber.trim().toUpperCase(),
          section: scriptData.section || normalizedSection,
          teamName: scriptData.teamName,
          selectedEvents: scriptData.selectedEvents,
          eventCounts: scriptData.eventCounts,
          maxPerEvent: scriptData.maxPerEvent || MAX_REGISTRATIONS_PER_EVENT,
          message:
            scriptData.message ||
            "Registration successfully recorded in Google Sheets.",
        },
        { status: 200 }
      );
    } catch (fetchErr) {
      return NextResponse.json(
        {
          success: false,
          code: "GOOGLE_SHEETS_NETWORK_ERROR",
          error: `Failed to communicate with Google Sheets endpoint: ${fetchErr.message}. Verify that the Google Apps Script Web App is deployed with 'Anyone' access.`,
        },
        { status: 502 }
      );
    }
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        code: "INTERNAL_SERVER_ERROR",
        error: `Unexpected server error: ${err.message}`,
      },
      { status: 500 }
    );
  }
}

/**
 * GET Handler for Health Check, Config Verification & Live Event Registration Counts
 */
export async function GET() {
  const googleScriptUrl =
    process.env.GOOGLE_SCRIPT_URL ||
    process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL;

  const isConfigured = Boolean(googleScriptUrl && googleScriptUrl.trim());

  if (!isConfigured) {
    return NextResponse.json({
      status: "ok",
      service: "EDATUM 2K27 Registration API",
      googleSheetsConfigured: false,
      countsAvailable: false,
      maxPerEvent: MAX_REGISTRATIONS_PER_EVENT,
      eventCounts: null,
      timestamp: new Date().toISOString(),
    });
  }

  try {
    const res = await fetch(googleScriptUrl.trim(), {
      method: "GET",
      cache: "no-store",
      redirect: "follow",
    });

    if (!res.ok) {
      return NextResponse.json({
        status: "ok",
        service: "EDATUM 2K27 Registration API",
        googleSheetsConfigured: true,
        countsAvailable: false,
        maxPerEvent: MAX_REGISTRATIONS_PER_EVENT,
        eventCounts: null,
        countError: `Google Sheets endpoint returned HTTP ${res.status}`,
        timestamp: new Date().toISOString(),
      });
    }

    const data = await res.json();
    const hasCounts = Boolean(data && data.eventCounts && typeof data.eventCounts === "object");

    return NextResponse.json({
      status: "ok",
      service: "EDATUM 2K27 Registration API",
      googleSheetsConfigured: true,
      countsAvailable: hasCounts,
      maxPerEvent: data?.maxPerEvent || MAX_REGISTRATIONS_PER_EVENT,
      eventCounts: hasCounts ? data.eventCounts : null,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    return NextResponse.json({
      status: "ok",
      service: "EDATUM 2K27 Registration API",
      googleSheetsConfigured: true,
      countsAvailable: false,
      maxPerEvent: MAX_REGISTRATIONS_PER_EVENT,
      eventCounts: null,
      countError: err.message,
      timestamp: new Date().toISOString(),
    });
  }
}
