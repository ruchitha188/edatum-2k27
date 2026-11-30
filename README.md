# EDATUM 2K27 – STRIDES
**EXPLORE · ANALYZE · INNOVATE**

Official event website for **EDATUM 2K27 – STRIDES**, a national-level Data Science convergence organized by the **Department of CSE (Data Science)** at **Pragati University** (NAAC A+ Accredited), presented by **PATHUB** (Pragati Advanced Technology Hub) in association with the **Society for Data Science (SDS)**.

- **Event Dates**: January 8 & 9, 2027
- **Event Mode**: 100% Online Mode
- **Technology Stack**: Next.js 14 (App Router), React 18, Tailwind CSS, Framer Motion, Lucide Icons

---

## Flagship Competitions

The website showcases **exactly three official competitions**:

1. **DATA VISTA** — *Data Visualisation*
   - Transform raw datasets into meaningful and visually appealing dashboards using tools like Tableau, Power BI, Excel, or Python.
2. **DATA GLIMPSE** — *Data Storytelling (Video)*
   - Transform datasets into engaging and meaningful stories using AI-generated or animated videos.
3. **DATA NEXUS** — *Project Expo (with Agents)*
   - Showcase innovative projects, autonomous AI agent pipelines, and real-world implementations across domains.

---

## Organizing Leadership

- **Head of the Department**: Mr. M. V. Rajesh, Associate Professor
- **Faculty Coordinators**: Mr. B. Janu Naik, Mr. K. Srikanth
- **Student Coordinators**: G. Krishna Kowshik, P. Ramya Sri

---

## Key Website Features

1. **Direct Online Registration System**:
   - Individual & Team registration options.
   - Dynamic team members management with configurable constraints.
   - Multi-event checkboxes allowing registration for one, two, or all three competitions in a single submission.
   - Comprehensive Indian states/UTs dropdown.
   - Real-time client-side and server-side validation.
2. **Google Sheets Integration Backend**:
   - Automated storage in 3 tabs: `REGISTRATIONS`, `TEAM_MEMBERS`, `EVENT_SELECTIONS`.
   - Concurrency locking with `LockService` to prevent race conditions.
   - Sanitization against CSV/Formula injection.
   - Duplicate registration prevention by email and competition.
   - Generates unique IDs: `EDATUM27-XXXXX-001`.
   - **Verification Gate**: The website **never** reports success unless the Google Sheets backend has permanently recorded the entry.
3. **Interactive Media & Design**:
   - Gallery with responsive image grid, category filters, and interactive lightbox with keyboard controls (`Esc`, `←`, `→`).
   - Clear distinction between official assets and event demonstration placeholders.
   - Floating capsule navigation with animated active indicators and responsive mobile drawer.
   - Subtle digital network and circuit-board ambient graphics.
   - Full accessibility support including `prefers-reduced-motion` and `:focus-visible` rings.
4. **Complete SEO & Metadata**:
   - Next.js dynamic Open Graph images and Twitter cards.
   - Dynamic XML Sitemap (`/sitemap.xml`).
   - Robots configuration (`/robots.txt`).
   - Dynamic SVG favicon (`/icon`).

---

## Local Development & Setup

### Prerequisites
- Node.js 18.17+ or Node.js 20+
- npm or yarn

### Installation
```bash
# Install dependencies
npm install

# Run development server
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment Variables

Create a file named `.env.local` in the root directory:

```env
# Google Apps Script Web App Deployment URL
GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec

# Optional: Public site domain for SEO and Canonical URLs
NEXT_PUBLIC_SITE_URL=https://edatum2k27.pragati.ac.in
```

> **Note**: If `GOOGLE_SCRIPT_URL` is empty, the registration form safely displays an administrative configuration alert and rejects submissions with HTTP 503 rather than falsely claiming success.

---

## Google Apps Script Setup (3 Spreadsheet Tabs)

1. Open **[Google Sheets](https://sheets.new)** and name it `EDATUM 2K27 Registrations - STRIDES`.
2. Go to **Extensions** > **Apps Script**.
3. Replace the editor contents with the entire code from [`google-apps-script/Code.gs`](./google-apps-script/Code.gs).
4. Click **Deploy** > **New deployment**.
5. Select type: **Web app**.
   - **Execute as**: `Me`
   - **Who has access**: `Anyone` *(Crucial: allows the server API to record submissions without requiring Google account sign-in)*
6. Click **Deploy**, authorize permissions, and copy the **Web App URL** (ends in `/exec`).
7. Paste this URL into `.env.local` as `GOOGLE_SCRIPT_URL`.

Full step-by-step documentation is available in [`google-apps-script/README.md`](./google-apps-script/README.md).

---

## Vercel Deployment Guide

### Option 1: Vercel Dashboard (Recommended)
1. Push this repository to GitHub, GitLab, or Bitbucket.
2. In [Vercel Dashboard](https://vercel.com/dashboard), click **Add New...** > **Project**.
3. Import your repository.
4. In **Environment Variables**, add:
   - `GOOGLE_SCRIPT_URL`: Your deployed Google Apps Script Web App URL.
   - `NEXT_PUBLIC_SITE_URL`: Your live domain (e.g., `https://edatum2k27.vercel.app`).
5. Click **Deploy**.

### Option 2: Vercel CLI
```bash
# Login to Vercel
npx vercel login

# Link and deploy
npx vercel

# Deploy to production with environment variables
npx vercel --prod
```

### Production-Ready Sign-off Criteria
Before declaring the system production-ready for public student registration:
1. Verify that `GOOGLE_SCRIPT_URL` is set in Vercel project environment variables.
2. Submit a test registration from the live `/register` URL.
3. Open the linked Google Spreadsheet and confirm that new rows were inserted in all 3 tabs:
   - `REGISTRATIONS`
   - `TEAM_MEMBERS`
   - `EVENT_SELECTIONS`
4. Confirm that the student receives the official `EDATUM27-XXXXX-001` confirmation screen.
