# Online Browser Version

A lightweight, static web app you can open directly in your browser. No installs, no build step.

## Quick start

Option 1: Open directly
- Double‑click `index.html` (or open it in your browser).
- Note: Service Worker/PWA features require HTTPS or `http://localhost`, so they won't run when opened as a `file://` URL.

Option 2: Serve locally (enables PWA features)
- With Python 3 preinstalled:
  - macOS/Linux: `python3 -m http.server 8080`
  - Windows (PowerShell): `py -m http.server 8080`
- Then open: http://localhost:8080/

## What is included
- `index.html` – the app shell
- `styles.css` – styling
- `script.js` – small interactive demo (counter and text transformer)
- `manifest.webmanifest` – PWA manifest
- `service-worker.js` – caches assets for offline use
- `favicon.svg` – site icon

## Deploying online
Any static hosting will work, for example:
- GitHub Pages
- Netlify
- Vercel (Static Site)
- Cloudflare Pages

Just deploy the repository root (where `index.html` resides).

### GitHub Pages
1. Push the repo to GitHub
2. In the repository, go to Settings → Pages
3. Select your branch and set the folder to `/ (root)`
4. Save; your site will be available at the provided URL

## Offline and installable (PWA)
- When served over HTTPS or `localhost`, the Service Worker pre-caches core files so the app works offline.
- Most browsers will offer "Install" (Add to Home Screen) from the address bar or browser menu.

## Notes
- Everything runs entirely client‑side.
- No dependencies or package manager required.
