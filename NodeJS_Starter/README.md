# HelioGrid — Node.js Starter (Express + EJS)

Serves all HelioGrid pages with mock plant data. This is a front-end
starter shell, not a SCADA backend: connect `data/plant.js` to your
historian or inverter API for production.

```sh
npm install
npm start
# open http://localhost:3000  (set PORT to change the port)
```

## Structure

- `server.js` — Express app: static assets, page routes (`/`, `/solar-arrays.html`, …), `/health`, 404 handling.
- `data/plant.js` — mock dataset (same shape as `HTML/assets/js/data.js`). The server injects it as `window.HELIO_DATA` on every page.
- `views/*.ejs` — one template per page; shared chrome lives in `views/partials/` (`head`, `sidebar`, `topbar`, `footer`, `scripts`).
- `public/assets/` — CSS, JS, and local vendor libraries served by Express.

## Notes

- The login page is a demo shell without authentication. Add your identity provider before exposing this starter beyond localhost.
- SCADA control buttons (Sync, Dispatch) show demo toasts only. Wire real control actions through an authorized, audited backend.
