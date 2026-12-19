# HelioGrid — SCSS + Vite Source

Modular SCSS source and Vite multi-page build for all 11 pages
(10 template pages + documentation).

```sh
npm install
npm run dev      # preview with hot reload
npm run build    # compile all pages to dist/
npm run preview  # serve the production build
```

## Structure

- `src/scss/_variables.scss` — design tokens (amber/teal palette, layout sizes). Edit here to rebrand.
- `src/scss/_layout.scss` — sidebar / topbar / content shell and responsive rules.
- `src/scss/_components.scss` — cards, KPIs, badges, flow diagram, string matrix, racks, tables, login.
- `src/scss/_pages.scss` — IV curve, ROI calculator, reports, documentation styles.
- `src/scss/_dark.scss` — dark-mode overrides (`data-bs-theme="dark"`).
- `src/scss/app.scss` — entry that composes the partials.
- `src/js/data.js` — demo dataset (`window.HELIO_DATA`).
- `src/js/main.js` — theme, charts, tables, ROI calculator, IV curve.
- `public/vendor/` — Bootstrap, Bootstrap Icons, ApexCharts, Plus Jakarta Sans (copied to `dist/` untouched).

The static `HTML/assets/css/app.css` is compiled from these same
partials with Sass, so both builds share one style source:

```sh
npx sass src/scss/app.scss ../HTML/assets/css/app.css --no-source-map
```
