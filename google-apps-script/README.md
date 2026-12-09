# EDATUM 2K27 – STRIDES: Google Sheets Backend Setup Guide

This guide walks you through connecting the **EDATUM 2K27 – STRIDES** website registration system directly to your own Google Spreadsheet using Google Apps Script.

---

## Architecture Overview

```
[Student in Browser] 
        ↓ (Submits Registration Form)
[Next.js Server API: /api/register]
        ↓ (Server-side validation & proxy)
[Google Apps Script Web App: doPost(e)]
        ↓ (Concurrency lock & sanitization)
[Google Spreadsheet Tabs]
   ├── Per-Event Tabs: DATA VISTA, DATA GLIMPSE, DATA NEXUS (Full Details + Team Members)
   ├── Master Tab 1:   REGISTRATIONS
   ├── Master Tab 2:   TEAM_MEMBERS
   └── Master Tab 3:   EVENT_SELECTIONS
```

> **CRITICAL RULE COMPLIANCE**:
> The website will **never** display a false success screen. It queries the Google Sheets API route and only displays confirmation once Google Sheets has permanently written the records.

---

## Step 1: Create the Google Spreadsheet

1. Open your web browser and navigate to: **[https://sheets.new](https://sheets.new)**
2. Rename the spreadsheet in the top left:
   ```
   EDATUM 2K27 Registrations - STRIDES
   ```
3. *Note: You do not need to create any columns or tabs manually.* The Apps Script code automatically sets up the tabs, column headers, background colors, and formatting on the very first registration!

---

## Step 2: Open Google Apps Script

1. In the Google Sheets top menu, click **Extensions** > **Apps Script**.
2. A new tab will open with the Apps Script code editor.
3. Rename the project at the top left to:
   ```
   EDATUM 2K27 Registration Backend
   ```
4. Delete all existing code in the `Code.gs` editor window.
5. Open the local file `google-apps-script/Code.gs` in this repository, copy all of its contents, and paste it into the editor.
6. Click the **Save** icon (floppy disk) or press `Ctrl + S` (`Cmd + S` on macOS).

---

## Step 3: Deploy as a Web App

1. In the top right corner of the Apps Script editor, click the blue **Deploy** button and select **New deployment**.
2. Click the **gear icon** (⚙️) next to *Select type* on the left, and choose **Web app**.
3. Fill in the deployment settings **exactly** as follows:
   - **Description**: `EDATUM 2K27 Registration Endpoint v1`
   - **Execute as**: `Me (your-email@gmail.com)` *(Default)*
   - **Who has access**: `Anyone` *(Crucial: This allows the website server to submit registrations without requiring Google login)*
4. Click **Deploy**.

---

## Step 4: Authorize the Script

1. Google will display a popup: *"Authorization required. This app requires your permission to access your Google Sheet."*
2. Click **Authorize access**.
3. Select your Google account.
4. If you see a warning: *"Google hasn't verified this app"*:
   - Click **Advanced** (in small gray text at the bottom left).
   - Click **Go to EDATUM 2K27 Registration Backend (unsafe)**.
   - Click **Allow**.
5. Once authorized, Google will display the **Deployment ID** and the **Web App URL**.
6. Copy the **Web App URL**. It will look like this:
   ```
   https://script.google.com/macros/s/AKfycbx...ABC123xyz.../exec
   ```

---

## Step 5: Connect the URL to the Website

1. In the root directory of your project, open `.env.local` (or create it if not present).
2. Paste your Web App URL as the `GOOGLE_SCRIPT_URL` variable:
   ```env
   GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
   ```
3. Save the file.
4. Restart your Next.js development server if it is running:
   ```bash
   npm run dev
   ```

---

## The Automatically Managed Tabs

When `setupSheets` is run or registrations arrive, the script creates and manages dedicated tabs for **each competition** as well as master summary sheets:

### Per-Event Tabs: `DATA VISTA`, `DATA GLIMPSE`, `DATA NEXUS`
Each competition gets its own dedicated sheet containing full participant/team leader and team member details (capped at **100 registrations per event**):
| Column | Field | Example |
| :--- | :--- | :--- |
| A | Timestamp | `2027-01-08 10:15:32` |
| B | Registration Type | `Individual` or `Team` |
| C | Team Name | `Data Wizards` (or `N/A`) |
| D | Participant / Team Leader | `Rahul Sharma` |
| E | Roll Number | `23A31A4401` |
| F | Email Address | `rahul@example.com` |
| G | Mobile Number | `9876543210` |
| H | College / University | `Pragati University` |
| I | Department | `CSE (Data Science)` |
| J | Year of Study | `3rd Year (UG)` |
| K | Section | `A` |
| L | State | `Andhra Pradesh` |
| M | Team Members Details | `1. Priya Varma (23A31A4402, Sec B) - priya@example.com, 9812345678 [...]` |

### Master Tab: `REGISTRATIONS`
Stores primary participant records across all competitions:
| Column | Field | Example |
| :--- | :--- | :--- |
| A | Timestamp | `2027-01-08 10:15:32` |
| B | Registration Type | `Individual` or `Team` |
| C | Team Name | `Data Wizards` (or `N/A`) |
| D | Participant / Leader Name | `Rahul Sharma` |
| E | Roll Number | `23A31A4401` |
| F | Email | `rahul@example.com` |
| G | Phone | `9876543210` |
| H | College / University | `Pragati University` |
| I | Department | `CSE (Data Science)` |
| J | Year of Study | `3rd Year (UG)` |
| K | Section | `A` |
| L | State | `Andhra Pradesh` |
| M | Selected Events | `DATA VISTA, DATA NEXUS` |

### Master Tab: `TEAM_MEMBERS`
Stores itemized records of each team member:
| Column | Field | Example |
| :--- | :--- | :--- |
| A | Selected Events | `DATA VISTA, DATA NEXUS` |
| B | Team Name | `Data Wizards` |
| C | Role | `Member 1` |
| D | Member Name | `Priya Varma` |
| E | Member Roll Number | `23A31A4402` |
| F | Email | `priya@example.com` |
| G | Phone | `9812345678` |
| H | College | `Pragati University` |
| I | Department | `CSE (Data Science)` |
| J | Section | `B` |

### Log Tab: `EVENT_SELECTIONS`
Stores itemized participation records per competition:
| Column | Field | Example |
| :--- | :--- | :--- |
| A | Event Name | `DATA VISTA` |
| B | Registration Type | `Team` |
| C | Participant / Team | `Data Wizards` |
| D | Roll Number | `23A31A4401` |
| E | Section | `A` |
| F | Primary Email | `rahul@example.com` |
| G | Phone | `9876543210` |
| H | College | `Pragati University` |
| I | Timestamp | `2027-01-08 10:15:32` |

---

## Testing & Verification

### 1. Test Endpoint Status via Browser or Curl
You can check if the endpoint is live:
```bash
curl http://localhost:3000/api/register
```
Expected response:
```json
{
  "status": "ok",
  "service": "EDATUM 2K27 Registration API",
  "googleSheetsConfigured": true
}
```

### 2. Test Submitting a Registration
Go to `http://localhost:3000/register`:
1. Choose either **Individual** or **Team**.
2. Select one or more competitions:
   - `DATA VISTA`
   - `DATA GLIMPSE`
   - `DATA NEXUS`
3. Enter participant and team details.
4. Click **Complete Registration**.
5. Once saved, you will see the **Registration Confirmed** screen with your verified registration summary.
6. Switch to your Google Sheet to verify that rows have appeared in all 3 tabs!

---

## Troubleshooting

- **Error: "Google Sheets backend is not configured"**:
  Make sure `GOOGLE_SCRIPT_URL` is set in `.env.local` and you have restarted the dev server.
- **Error: "A registration with this email address already exists"**:
  The system automatically prevents accidental duplicate registrations for the same competition with the same email. Use another email to test.
- **Error: "Failed to communicate with Google Sheets endpoint"**:
  Ensure the Web App was deployed with **"Who has access: Anyone"**. If set to "Only myself", external requests will be blocked.
