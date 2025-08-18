# Belotto Analytics – Static Site

Deploy-ready Landingpage for Power BI & Data Analytics consulting.

## Quickstart (GitHub → Vercel)
1. Create a new **public GitHub repo** and upload all files from this folder.
2. Go to **vercel.com → Add New Project → Import Git Repository**.
3. Framework preset: **Other** (static). Build Command: _none_. Output: `/` (root).
4. Deploy. Your site will be available at `https://<project>.vercel.app`.

## Customize
- Edit texts in `index.html` (Hero, Leistungen, Pakete, Kontakt).
- Colors/spacing in `styles.css`.
- Replace contact email in `index.html` and `script.js`.
- One-pager PDF: replace `/assets/belotto-onepager.pdf`.
- Social preview image: `/assets/og-image.png`.

## Notes
- Contact form uses `mailto:` (no backend).
- `vercel.json` enables clean URLs and adds basic security headers.
