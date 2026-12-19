# HelioGrid — Solar Farm & Microgrid SCADA Dashboard Template

A responsive dashboard template for solar plant operators and microgrid
engineers: live power-flow monitoring, PV string diagnostics with IV
curves, LiFePO₄ battery storage telemetry, PLN I-3 tariff billing with
net-metering, and an interactive ROI payback calculator. **10 pages**,
full **light / dark mode**, and **zero CDN dependencies** — every
library and font is bundled locally.

**Live demo:** https://mazdadangketir.github.io/heliogrid/ (active after
the v1.0 pull request is merged to `main`).

## Pages (10)

- **Control Center** (`index.html`) — SVG power-flow diagram (PV → inverter → BESS/load/grid), generation vs irradiance chart, BESS SoC gauge, inverter table, SCADA alerts
- **PV Arrays & Strings** (`solar-arrays.html`) — 48-MPPT matrix, block power chart, searchable/filterable 120-string telemetry table with shading & soiling alerts, CSV export
- **Panel Detail** (`panel-detail.html`) — string diagnosis with local-SVG IV curve (bypass-diode step), 20-module telemetry table
- **BESS Storage** (`battery-storage.html`) — SoC curve, SoH gauge, 4-rack LiFePO₄ monitoring with cell-delta balance, HVAC status
- **Energy Billing** (`energy-billing.html`) — PLN I-3 tariff + 65% net-metering export credit, monthly billing history, interactive ROI/payback/IRR calculator with cash-flow curve
- **Reports** (`reports.html`) — daily & monthly production, performance-ratio trend vs IEC 80% target, loss waterfall, CSV exports, print styles
- **Settings** (`settings.html`) — plant profile, alert thresholds, tariff basis, notifications, System/Light/Dark appearance (persisted)
- **UI Elements** (`ui-elements.html`) — amber/teal design tokens, typography, buttons, badges, KPI cards, forms, searchable icon gallery (click-to-copy)
- **Login** (`login.html`) — branded demo sign-in with password visibility toggle
- **404** (`404.html`) — not-found page

Plus in-template **Documentation** (`documentation.html`) and a
standalone copy in `Documentation/`.

## Repository layout

This repository root is the static HTML build (pages + `assets/`) so GitHub Pages can serve the demo directly from `main`. The downloadable package (`heliogrid-v1.zip`) contains the same build under `HTML/`, plus `NodeJS_Starter/`, `Source_SCSS_Vite/`, and `Documentation/` as below.

## What's inside

```
HelioGrid/
├── HTML/                  Static HTML version — open and use, no build step
│   ├── index.html               Control Center
│   ├── solar-arrays.html        PV Arrays & Strings
│   ├── panel-detail.html        Panel Detail (IV curve)
│   ├── battery-storage.html     BESS Storage
│   ├── energy-billing.html      Energy Billing & ROI
│   ├── reports.html             Reports
│   ├── settings.html            Settings
│   ├── ui-elements.html         Design system
│   ├── login.html               Sign-in (demo)
│   ├── 404.html                 Not-found page
│   ├── documentation.html       In-template guide
│   └── assets/                  CSS + JS + local vendor libraries & fonts
├── NodeJS_Starter/        Express + EJS starter (mock plant data)
│   ├── server.js                Serves all pages + /health
│   ├── data/plant.js            Mock dataset (single source of truth)
│   ├── views/                   EJS templates (+ partials)
│   └── public/                  Static CSS + JS served by Express
├── Source_SCSS_Vite/      SCSS source + Vite build (all pages)
│   ├── src/scss/                _variables, _layout, _components, _pages, _dark
│   ├── src/js/                  data.js + main.js (ES modules)
│   ├── public/vendor/           Local vendor libraries
│   └── vite.config.js           Multi-page build to dist/
└── Documentation/         Standalone HTML user guide
```

## Consistent demo data

The fictional Aurora plant (1.2 MWp, 500 kWh BESS) tells one story on
every page: 762.8 kW load + 180.0 kW charging = 942.8 kW inverter
output; 2,568.4 kWh generated so far; alerts A-1042/1043/1044 agree
across Control Center, Arrays, Panel Detail, and BESS. Edit
`assets/js/data.js` (or `data/plant.js` in the starter) to connect
your own telemetry — KPI values hydrate from that dataset.

## Dark mode

Every page has a topbar theme toggle. The choice is stored in
`localStorage` (`heliogrid-theme`), applied before first paint, and
falls back to `prefers-color-scheme` on first visit. Settings offers
System / Light / Dark; ApexCharts recolor automatically.

## No CDN required

Bootstrap 5.3, Bootstrap Icons, ApexCharts, and Plus Jakarta Sans are
bundled locally in `assets/vendor/`. The template makes no network
requests and works fully offline.

## Quick start

**Static HTML** — open any file in `HTML/` in a browser.

**Node.js starter:**
```sh
cd NodeJS_Starter
npm install
npm start        # http://localhost:3000
```

**SCSS + Vite:**
```sh
cd Source_SCSS_Vite
npm install
npm run dev      # preview with hot reload
npm run build    # compile all pages to dist/
```

## Notes

All demo data — plant, strings, tariffs, savings — is fictional sample
data. The ROI calculator is a screening model (see Documentation for
assumptions), not investment advice. SCADA control buttons are demo
toasts; connect them to an authorized backend before real control. The
Node.js starter is a front-end shell with mock data, not a complete
SCADA backend.

## License

Havenara Commercial License — see `LICENSE.md`. Regular License: one
end product. Extended License: multiple end products. Redistribution
of the template source is not permitted under either license.
Third-party components: see `CREDITS.md`.
