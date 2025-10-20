# Online Browser Version

A lightweight, static web app you can open directly in your browser. No installs, no build step.

## Quick start

Option 1: Open directly
- Double‑click `index.html` (or open it in your browser).

Option 2: Serve locally (recommended for some browsers)
- With Python 3 preinstalled:
  - macOS/Linux: `python3 -m http.server 8080`
  - Windows (PowerShell): `py -m http.server 8080`
- Then open: http://localhost:8080/

## What is included
- `index.html` – the app shell
- `styles.css` – styling
- `script.js` – small interactive demo (counter and text transformer)

## Deploying online
Any static hosting will work, for example:
- GitHub Pages
- Netlify
- Vercel (Static Site)
- Cloudflare Pages

Just deploy the repository root (where `index.html` resides).

## Notes
- Everything runs entirely client‑side.
- No dependencies or package manager required.
