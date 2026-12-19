/* HelioGrid Node.js starter — Express + EJS.
   Serves every template page with mock plant data from data/plant.js.
   Run: npm install && npm start  →  http://localhost:3000 */
const path = require('path');
const express = require('express');
const plant = require('./data/plant');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

const PAGES = {
  'index.html': 'index',
  'solar-arrays.html': 'solar-arrays',
  'panel-detail.html': 'panel-detail',
  'battery-storage.html': 'battery-storage',
  'energy-billing.html': 'energy-billing',
  'reports.html': 'reports',
  'settings.html': 'settings',
  'ui-elements.html': 'ui-elements',
  'login.html': 'login',
  '404.html': '404',
  'documentation.html': 'documentation'
};
const TITLES = {
  'index.html': { title: 'Control Center', topTitle: 'Control Center' },
  'solar-arrays.html': { title: 'PV Arrays & Strings', topTitle: 'PV Arrays & Strings' },
  'panel-detail.html': { title: 'Panel Detail', topTitle: 'Panel Detail' },
  'battery-storage.html': { title: 'BESS Storage', topTitle: 'BESS Storage' },
  'energy-billing.html': { title: 'Energy Billing & ROI', topTitle: 'Energy Billing' },
  'reports.html': { title: 'Reports', topTitle: 'Reports' },
  'settings.html': { title: 'Settings', topTitle: 'Settings' },
  'ui-elements.html': { title: 'UI Elements', topTitle: 'UI Elements' },
  'login.html': { title: 'Sign In', topTitle: 'Sign In' },
  '404.html': { title: 'Page Not Found', topTitle: '404' },
  'documentation.html': { title: 'Documentation', topTitle: 'Documentation' }
};
const DESCRIPTIONS = {
  'index.html': 'HelioGrid Control Center: live solar power flow, generation telemetry, BESS state, and alerts.',
  'solar-arrays.html': 'PV array monitoring: MPPT matrix, string telemetry, shading and soiling alerts.',
  'panel-detail.html': 'Panel diagnostics: IV curve, module telemetry, shading analysis.',
  'battery-storage.html': 'BESS monitoring: SoC, SoH, rack telemetry, HVAC.',
  'energy-billing.html': 'Energy billing with PLN I-3 tariff, net-metering, and ROI calculator.',
  'reports.html': 'Solar analytics: production, performance ratio, CSV exports.',
  'settings.html': 'Plant settings: profile, thresholds, tariff, theme.',
  'ui-elements.html': 'HelioGrid design system and component showcase.',
  'login.html': 'HelioGrid demo sign-in.',
  '404.html': 'HelioGrid page not found.',
  'documentation.html': 'HelioGrid documentation and user guide.'
};

function renderPage(res, file) {
  const meta = TITLES[file] || { title: 'HelioGrid', topTitle: 'HelioGrid' };
  res.render(PAGES[file], {
    title: meta.title,
    topTitle: meta.topTitle,
    description: DESCRIPTIONS[file] || meta.title,
    active: file,
    dataJson: JSON.stringify(plant).replace(/</g, '\\u003c')
  });
}

app.get('/health', (req, res) => res.json({ ok: true, app: 'heliogrid-starter' }));
app.get('/', (req, res) => renderPage(res, 'index.html'));
Object.keys(PAGES).forEach((file) => {
  app.get('/' + file, (req, res) => renderPage(res, file));
  if (file !== 'index.html') {
    app.get('/' + file.replace('.html', ''), (req, res) => renderPage(res, file));
  }
});
app.use((req, res) => {
  res.status(404);
  renderPage(res, '404.html');
});

app.listen(PORT, () => {
  console.log('HelioGrid starter running at http://localhost:' + PORT);
});
