# reporepo

Minimal static web app scaffold (Vite + React + TypeScript) with automatic deployment to GitHub Pages.

- Live site: https://jokedud.github.io/reporepo/
- Repository: https://github.com/jokedud/reporepo

## Tech stack
- [Vite](https://vitejs.dev/) for bundling
- [React](https://react.dev/) + TypeScript
- Deployed with GitHub Actions to GitHub Pages

## Local development
Although no local setup is required to view the site, you can run it locally if you like:

```bash
npm ci
npm run dev
```

Then open the printed local URL.

## Deployments (CI/CD)
Deployments are fully automated via GitHub Actions. On every push to `main`:

1. The workflow installs dependencies and builds the site (`npm run build`).
2. The generated `dist/` folder is uploaded as an artifact.
3. The Pages action publishes the artifact to GitHub Pages.

Workflow file: `.github/workflows/deploy-pages.yml`.

Permissions required for the workflow are scoped to Pages only (contents: read, pages: write, id-token: write).

## GitHub Pages configuration
This project is designed to be hosted at the subpath `/reporepo/` under `https://jokedud.github.io/`.

- Vite base path is set to `/reporepo/` in `vite.config.ts` so asset links are correct in production.
- A `404.html` is included for single-page-app fallback on GitHub Pages.

If you fork/rename the repository:

- Update the base path in `vite.config.ts` to match the new repository name (e.g., `/my-new-repo/`).
- Update the links in this README.
- Optional: If you change the default branch, update the `branches` setting in `.github/workflows/deploy-pages.yml`.

If you later want a custom domain:

- Configure it in the repository Settings → Pages, and add a `CNAME` file to the project root or `public/` directory with the domain name. You may also need to remove/adjust the `base` in `vite.config.ts`.

## Scripts
- `npm run dev` – Start the Vite dev server
- `npm run build` – Build the production bundle to `dist/`
- `npm run preview` – Preview the production build locally

## Bundle size
The landing page is intentionally minimal and ships a modest bundle (<1 MB of initial JS).

## License
MIT
