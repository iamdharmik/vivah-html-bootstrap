# Vivah — Indian Marriage Biodata Builder

A full-stack React, TypeScript, Tailwind CSS, and Express web application for creating, customizing, completely previewing, and instantly downloading high-resolution **A4 PDF** and **WhatsApp PNG** marriage biodatas in English, Hindi (`हिन्दी`), Gujarati (`ગુજરાતી`), and Marathi (`मराठी`).

---

## Features

- **Curated & Ready-Made Templates**: 4 signature designs (*Royal Maroon Gold*, *Blush Pink Floral*, *Ivory Gold Scrollwork*, *Midnight Teal Mandala*) that dynamically restyle the live builder & A4 export, plus an owner-only **Template Studio** for uploading ready-made templates or hiding/restoring templates.
- **Full Live Customization**: Accent color swatches, Royal Serif / Modern Sans typography, auspicious headers & emblems (`श्री`, `ॐ`, `卐`, `✿`, `None`), photo upload & frame shapes (`Rounded`, `Circle`, `Square`), custom fields, and per-detail **Remove / Restore** controls.
- **Complete Preview & Instant Free Download**: View the entire unclipped biodata (Personal, Career, Family, Partner Expectations, Contact Details, and Custom Fields) live and inside the full-page preview modal, then download crisp **A4 PDF** or **WhatsApp PNG** directly with no payment or watermark barriers.
- **Free Pass Code Save & Reload**: Every downloaded biodata is saved locally with a unique `VVH-XXXXXX` Pass Code so you can reload, edit, and re-download anytime via **My Biodatas**.
- **Zero External Database Setup Required**: Uses local JSON file storage in `./data/` so you can run and test everything offline/locally in seconds.

---

## Prerequisites

Make sure you have **Node.js (v20 or higher — Node v22 recommended)** and **npm** installed.

Check your versions:
```bash
node -v
npm -v
```

---

## Step-by-Step Local Setup & Commands

### 1. Extract the Project ZIP & Enter the Folder
```bash
unzip vivah-biodata-builder.zip -d vivah-biodata-builder
cd vivah-biodata-builder
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables (`.env`)
Copy `.env.example` to `.env`:

**On macOS / Linux:**
```bash
cp .env.example .env
```

**On Windows (PowerShell):**
```powershell
Copy-Item .env.example .env
```

Open `.env` and customize any local settings you want:
```env
# Optional: Owner Template Studio passcode (default: vivah2026)
ADMIN_PIN="vivah2026"
```
> Note: On port `3000`, `APP_URL` and `GEMINI_API_KEY` are not required for running the biodata builder locally.

---

## Local Database Guide (`./data/`)

This application uses a **zero-config local file database** stored inside the `./data/` directory at the project root. You do **not** need to install PostgreSQL, MySQL, or MongoDB to run or test locally.

When you start the server (`npm run dev` or `npm start`), Express automatically creates `./data/` and initializes two JSON files on demand:

| File Path | Purpose |
| :--- | :--- |
| `data/biodatas.json` | Stores saved biodata records keyed by `passCode` (`VVH-XXXXXX`) along with edit history so you can reload and update profiles anytime. |
| `data/templates.json` | Stores owner-uploaded ready-made templates (`isPublic: true/false`) and `hiddenBuiltInIds`. |

### Inspecting Your Local Database
While testing locally, you can inspect saved records at any time:

**macOS / Linux:**
```bash
cat data/biodatas.json
cat data/templates.json
```

**Windows (PowerShell):**
```powershell
Get-Content data/biodatas.json
Get-Content data/templates.json
```

### Resetting the Local Database
To wipe all test biodatas or uploaded templates and start fresh:

**macOS / Linux:**
```bash
rm -rf data
```

**Windows (PowerShell):**
```powershell
Remove-Item -Recurse -Force data
```
The server will automatically recreate clean empty files on the next API request.

---

## Running & Testing in Your Local Browser

### Start the Local Development Server
Run this command from the project root directory:
```bash
npm run dev
```
You should see:
```
Vivah server listening on http://localhost:3000
```

### Open in Local Browser
Open your browser (Chrome, Edge, Safari, or Firefox) and navigate to:
```
http://localhost:3000
```

### Local Testing Checklist

1. **Test Biodata Creation & Complete Live Preview**
   - Pick any template in **1. Template & Photo**.
   - Click **Fill Sample** (or type your own details using the inline placeholders) and test clicking **Remove** on any detail you want excluded.
   - Verify the live preview displays **all** sections completely from top to bottom (Personal, Career, Family, Partner Expectations, and Contact Details).

2. **Test Full Preview Modal & Instant A4 PDF / PNG Download**
   - Click **Preview Complete Biodata & Download** at the bottom of the form.
   - Scroll inside the preview modal to verify the complete biodata sheet renders clearly.
   - Click **Download A4 PDF** or **Download WhatsApp PNG** to export immediately and verify a `VVH-XXXXXX` Pass Code is issued and saved in `data/biodatas.json`.

3. **Test Existing Biodata Lookup & Reload**
   - Click **My Biodatas** in the top navigation bar.
   - Enter your saved `VVH-XXXXXX` Pass Code or phone number.
   - Load the record back into the builder, edit a field, and re-download to verify updates persist inside `data/biodatas.json`.

4. **Test Owner Template Studio (Add / Remove Templates)**
   - Scroll to the footer and click **Template Studio** (or visit `http://localhost:3000/?studio=admin` or press `Ctrl + Shift + A`).
   - Enter your `ADMIN_PIN` (default: `vivah2026`).
   - Upload any A4 portrait image (`PNG`, `JPG`, `WEBP`, `SVG`) to add a ready-made template (keep it **Private** or toggle **Make Public**), or **Remove / Restore** built-in templates.

---

## Type-Check, Build & Production Mode

Before deploying or running a production build locally:

```bash
# 1. Verify TypeScript types
npm run lint

# 2. Build optimized frontend bundle into ./dist
npm run build

# 3. Start production server on port 3000
NODE_ENV=production npm start
```
On Windows PowerShell for step 3:
```powershell
$env:NODE_ENV="production"; npm start
```

---

## Project Structure

```text
├── server.ts                            # Express backend, APIs & local JSON DB (/data/*.json)
├── index.html                           # HTML entry & Google Fonts
├── package.json                         # Scripts & dependencies
├── .env.example                         # Environment variable template
├── vite.config.ts                       # Vite + Tailwind CSS v4 config
└── src/
    ├── App.tsx                          # Main app state & modal orchestration
    ├── index.css                        # Theme tokens & typography
    ├── data/templates.ts                # Built-in templates, language labels & placeholders
    ├── types/biodata.ts                 # Shared TypeScript interfaces
    ├── utils/pdfGenerator.ts            # 200 DPI Canvas -> A4 PDF & PNG exporter
    └── components/
        ├── Navbar.tsx                   # Top navigation bar
        ├── HeroSection.tsx              # Hero banner
        ├── TemplateShowcase.tsx         # Template gallery & category filter
        ├── BiodataBuilder.tsx           # 4-tab editor & complete live preview
        ├── BiodataSheet.tsx             # Complete printable biodata sheet layout
        ├── PreviewConfirmModal.tsx      # Full preview & direct PDF/PNG download modal
        ├── ExistingBiodataModal.tsx     # Pass Code & phone lookup modal
        ├── AdminTemplateStudioModal.tsx # PIN-protected template upload & removal studio
        └── PricingAndFooter.tsx         # How It Works, Testimonials, FAQs & Footer
```
