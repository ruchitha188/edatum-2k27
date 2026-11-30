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
[Google Spreadsheet with 3 Tabs]
   ├── Tab 1: REGISTRATIONS
   ├── Tab 2: TEAM_MEMBERS
   └── Tab 3: EVENT_SELECTIONS
```

> **CRITICAL RULE COMPLIANCE**:
> The website will **never** display a false success screen. It queries the Google Sheets API route and only displays confirmation and the official Registration ID once Google Sheets has permanently written the records.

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

## The 3 Automatically Managed Tabs

When registrations start arriving, the script creates and manages three distinct sheets:

### Tab 1: `REGISTRATIONS`
Stores primary participant records and team summaries:
| Column | Field | Example |
| :--- | :--- | :--- |
| A | Registration ID | `EDATUM27-7K82M-001` |
| B | Timestamp | `2027-01-08 10:15:32` |
| C | Registration Type | `Individual` or `Team` |
| D | Team Name | `Data Wizards` (or `N/A`) |
| E | Participant / Leader Name | `Rahul Sharma` |
| F | Email | `rahul@example.com` |
| G | Phone | `9876543210` |
| H | College / University | `Pragati University` |
| I | Department | `CSE (Data Science)` |
| J | Year of Study | `3rd Year (UG)` |
| K | State | `Andhra Pradesh` |
| L | Selected Events | `DATA VISTA, DATA NEXUS` |

### Tab 2: `TEAM_MEMBERS`
Stores itemized records of each team member linked by Registration ID:
| Column | Field | Example |
| :--- | :--- | :--- |
| A | Registration ID | `EDATUM27-7K82M-001` |
| B | Team Name | `Data Wizards` |
| C | Role | `Member 1` |
| D | Member Name | `Priya Varma` |
| E | Email | `priya@example.com` |
| F | Phone | `9812345678` |
| G | College | `Pragati University` |
| H | Department | `CSE (Data Science)` |

### Tab 3: `EVENT_SELECTIONS`
Stores itemized participation records per competition:
| Column | Field | Example |
| :--- | :--- | :--- |
| A | Registration ID | `EDATUM27-7K82M-001` |
| B | Event Name | `DATA VISTA` |
| C | Registration Type | `Team` |
| D | Participant / Team | `Data Wizards` |
| E | Primary Email | `rahul@example.com` |
| F | Phone | `9876543210` |
| G | College | `Pragati University` |
| H | Timestamp | `2027-01-08 10:15:32` |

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
5. Once saved, you will see the **Registration Confirmed** screen displaying the official Registration ID (e.g. `EDATUM27-XXXXX-001`).
6. Switch to your Google Sheet to verify that rows have appeared in all 3 tabs!

---

## Troubleshooting

- **Error: "Google Sheets backend is not configured"**:
  Make sure `GOOGLE_SCRIPT_URL` is set in `.env.local` and you have restarted the dev server.
- **Error: "A registration with this email address already exists"**:
  The system automatically prevents accidental duplicate registrations for the same competition with the same email. Use another email to test.
- **Error: "Failed to communicate with Google Sheets endpoint"**:
  Ensure the Web App was deployed with **"Who has access: Anyone"**. If set to "Only myself", external requests will be blocked.
