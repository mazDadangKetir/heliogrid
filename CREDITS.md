# HelioGrid — Third-Party Credits

HelioGrid bundles the following open-source components locally (no CDN).
Each remains under its own license; this file is a summary, not a
replacement for the full license texts in the respective projects.

| Component | Version | License | Used for |
|---|---|---|---|
| Bootstrap | 5.3.3 | MIT | Layout, components, color modes |
| Bootstrap Icons | 1.11.3 | MIT | Icon font (`bi-*` classes) |
| ApexCharts | 3.54.1 | MIT | Generation, gauge, billing, reports, ROI charts |
| Plus Jakarta Sans | Fontsource 5.x | SIL Open Font License 1.1 | Template typography (self-hosted woff2) |
| Express | 4.21.x | MIT | Node.js starter server |
| EJS | 3.1.x | Apache-2.0 | Node.js starter templates |
| Vite | 5.4.x | MIT | SCSS/Vite build tooling (dev only) |
| Dart Sass | 1.83.x | MIT | SCSS compilation (dev only) |

Notes:

- Bootstrap, Bootstrap Icons, ApexCharts, and Plus Jakarta Sans ship in
  `HTML/assets/vendor/` (and the equivalent `public/` folders of the
  Node and Vite builds) so the template works fully offline.
- Express/EJS are runtime dependencies of `NodeJS_Starter` only.
  Vite/Sass are build-time tools for `Source_SCSS_Vite` only and are
  not required to use the static HTML build.
- No stock photos or third-party demo data are bundled. All plant data,
  charts, and diagrams are fictional sample content created for this
  template.
