# Vivah — Indian Marriage Biodata Builder (HTML, CSS, JS & Bootstrap 5)

A **100% standalone HTML, CSS, Vanilla JavaScript, and Bootstrap 5** web application with **zero npm dependencies, zero build tools, and zero external PDF/icon modules**.

---

## Included Files

```text
vivah-html-bootstrap/
├── index.html                  # Semantic Bootstrap 5 layout & modals
├── README.md                   # Local setup & testing instructions
├── css/
│   └── style.css               # Custom Vivah royal styling & sheet styles
├── js/
│   ├── templates.js            # 4 themes, 4 language packs, placeholders & samples
│   ├── sheet.js                # Pure JS live biodata & SVG border renderer
│   ├── export.js               # Pure HTML5 Canvas PNG & native PDF 1.4 exporter
│   └── app.js                  # Form logic, localStorage persistence & Template Studio
└── assets/portraits/           # Sample portraits for the 4 template cards
    ├── portrait_maroon.jpg
    ├── portrait_blush.jpg
    ├── portrait_ivory.jpg
    └── portrait_teal.jpg
```

---

## How to Run Locally in Your Browser

### 1. Extract the ZIP
```bash
unzip vivah-html-bootstrap.zip -d vivah-html-bootstrap
cd vivah-html-bootstrap
```

### 2. Open Locally (Recommended: Any Static Local Server)
Using a local static server ensures smooth font rendering and clean canvas exports:

**Option A — Python (Built-in on macOS / Linux / Windows):**
```bash
python3 -m http.server 8080
```
Then open in your browser: `http://localhost:8080`

**Option B — VS Code Live Server:**
Right-click `index.html` inside VS Code and choose **Open with Live Server**.

**Option C — Direct Browser Open:**
Double-click `index.html` to open it directly in Chrome, Edge, Firefox, or Safari.

---

## Features

- **4 Signature Live Themes**: *Royal Maroon Gold*, *Blush Pink Floral*, *Ivory Gold Scrollwork*, and *Midnight Teal Mandala*—with full example biodatas and portraits in the gallery.
- **Zero-Module PNG & PDF Export**: Generates high-resolution **PNG** and **A4 PDF** files directly in the browser using native HTML5 Canvas and a built-in pure JavaScript PDF 1.4 generator.
- **4 Languages**: English, Hindi (`हिन्दी`), Gujarati (`ગુજરાતી`), and Marathi (`मराठी`).
- **Browser Local Storage Database**: Automatically saves created biodatas with a `VVH-XXXXXX` Pass Code in `localStorage` (`vivah_local_biodatas_v1`) so you can search and reload them anytime under **My Biodatas**.
- **Owner Template Studio**: Click **Template Studio** in the footer (PIN: `vivah2026`) to upload custom ready-made templates or hide/restore built-in themes.
