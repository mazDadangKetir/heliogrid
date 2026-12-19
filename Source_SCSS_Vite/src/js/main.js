/* HelioGrid Vite entry: loads the demo dataset, then the template logic. */
import './data.js';

/* HelioGrid main script: theme, shell, demo telemetry, charts,
   tables, ROI calculator, IV curve, settings, and UI helpers.
   Demo data lives in assets/js/data.js (window.HELIO_DATA). */
(function () {
  'use strict';

  function onReady(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  var D = window.HELIO_DATA || {};
  var fmt = {
    num: function (v, dec) {
      return Number(v).toLocaleString('en-US', { minimumFractionDigits: dec || 0, maximumFractionDigits: dec || 0 });
    },
    idr: function (v) {
      if (Math.abs(v) >= 1e9) return 'Rp ' + (v / 1e9).toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' B';
      if (Math.abs(v) >= 1e6) return 'Rp ' + (v / 1e6).toLocaleString('en-US', { maximumFractionDigits: 1 }) + ' M';
      return 'Rp ' + fmt.num(Math.round(v));
    },
    idrFull: function (v) { return 'Rp ' + fmt.num(Math.round(v)); },
    usd: function (v) {
      var fx = (D.billing && D.billing.fxIdrPerUsd) || 16000;
      return '$' + fmt.num(Math.round(v / fx));
    }
  };
  window.HGFmt = fmt;

  /* ---------------- Theme (light / dark) ---------------- */
  var HelioTheme = (function () {
    var KEY = 'heliogrid-theme';
    var charts = [];
    function current() {
      return document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'dark' : 'light';
    }
    function fore() { return current() === 'dark' ? '#c9ddd8' : '#43534f'; }
    function grid() { return current() === 'dark' ? '#1e3a42' : '#e4ece9'; }
    function syncToggleUI(theme) {
      document.querySelectorAll('.js-theme-toggle').forEach(function (btn) {
        var icon = btn.querySelector('i');
        if (icon) icon.className = 'bi ' + (theme === 'dark' ? 'bi-sun' : 'bi-moon-stars');
        btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
        btn.setAttribute('title', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      });
      document.querySelectorAll('input[name="themePref"]').forEach(function (radio) {
        if (radio.value === 'system') radio.checked = !localStorage.getItem(KEY);
        else radio.checked = localStorage.getItem(KEY) === radio.value;
      });
    }
    function syncCharts(theme) {
      charts.forEach(function (chart) {
        try {
          chart.updateOptions({
            theme: { mode: theme },
            chart: { foreColor: fore(), background: 'transparent' },
            grid: { borderColor: grid() },
            tooltip: { theme: theme }
          }, false, false);
        } catch (e) { /* chart already destroyed */ }
      });
    }
    function apply(theme, persist) {
      document.documentElement.setAttribute('data-bs-theme', theme);
      if (persist) { try { localStorage.setItem(KEY, theme); } catch (e) {} }
      syncToggleUI(theme);
      syncCharts(theme);
    }
    function applyPreference(pref) {
      if (pref === 'system') {
        try { localStorage.removeItem(KEY); } catch (e) {}
        apply(window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light', false);
      } else apply(pref, true);
    }
    function register(chart) {
      charts.push(chart);
      try {
        chart.updateOptions({
          theme: { mode: current() },
          chart: { foreColor: fore(), background: 'transparent' },
          grid: { borderColor: grid() },
          tooltip: { theme: current() }
        }, false, false);
      } catch (e) {}
      return chart;
    }
    function init() {
      syncToggleUI(current());
      document.querySelectorAll('.js-theme-toggle').forEach(function (btn) {
        btn.addEventListener('click', function () { apply(current() === 'dark' ? 'light' : 'dark', true); });
      });
      document.querySelectorAll('input[name="themePref"]').forEach(function (radio) {
        radio.addEventListener('change', function () { applyPreference(radio.value); });
      });
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
        if (!localStorage.getItem(KEY)) apply(e.matches ? 'dark' : 'light', false);
      });
      window.addEventListener('storage', function (e) {
        if (e.key === KEY) apply(e.newValue === 'dark' ? 'dark' : 'light', false);
      });
    }
    return { current: current, apply: apply, register: register, init: init, fore: fore, grid: grid };
  })();
  window.HelioTheme = HelioTheme;

  /* ---------------- Toasts ---------------- */
  function hgToast(title, message, tone) {
    var zone = document.querySelector('.hg-toast-zone');
    if (!zone) {
      zone = document.createElement('div');
      zone.className = 'hg-toast-zone';
      zone.setAttribute('aria-live', 'polite');
      document.body.appendChild(zone);
    }
    var icons = { success: 'bi-check-circle-fill text-success', info: 'bi-info-circle-fill text-info', warning: 'bi-exclamation-triangle-fill text-warning' };
    var el = document.createElement('div');
    el.className = 'toast show align-items-center border-0 mb-2 shadow';
    el.setAttribute('role', 'status');
    el.innerHTML = '<div class="d-flex"><div class="toast-body"><strong class="d-block"><i class="bi ' + (icons[tone] || icons.info) + ' me-1"></i>' + title + '</strong><span class="small">' + message + '</span></div>' +
      '<button type="button" class="btn-close me-2 m-auto" aria-label="Close"></button></div>';
    zone.appendChild(el);
    el.querySelector('.btn-close').addEventListener('click', function () { el.remove(); });
    setTimeout(function () { if (el.parentNode) el.remove(); }, 5200);
  }
  window.HGToast = hgToast;

  /* ---------------- Shell: sidebar, scrim, demo clock ---------------- */
  function initShell() {
    var toggleBtn = document.getElementById('sidebarToggle');
    var sidebar = document.getElementById('helioSidebar');
    var scrim = document.getElementById('hgScrim');
    function closeSidebar() {
      if (sidebar) sidebar.classList.remove('show');
      if (scrim) scrim.classList.remove('show');
    }
    if (toggleBtn && sidebar) {
      toggleBtn.addEventListener('click', function () {
        sidebar.classList.toggle('show');
        if (scrim) scrim.classList.toggle('show', sidebar.classList.contains('show'));
      });
    }
    if (scrim) scrim.addEventListener('click', closeSidebar);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSidebar(); });
    if (sidebar) {
      sidebar.querySelectorAll('.nav-link').forEach(function (link) {
        link.addEventListener('click', function () { if (window.innerWidth < 992) closeSidebar(); });
      });
    }

    /* Demo plant clock: starts at the 11:42 snapshot and ticks forward,
       so every page tells one consistent story. */
    var clockEl = document.getElementById('liveClock');
    var demoSeconds = 11 * 3600 + 42 * 60;
    function pad(n) { return String(n).padStart(2, '0'); }
    function renderClock() {
      if (!clockEl) return;
      var h = Math.floor(demoSeconds / 3600) % 24;
      var m = Math.floor((demoSeconds % 3600) / 60);
      var s = demoSeconds % 60;
      clockEl.textContent = pad(h) + ':' + pad(m) + ':' + pad(s) + ' WIB';
    }
    renderClock();
    setInterval(function () { demoSeconds += 1; renderClock(); }, 1000);

    /* SCADA sync demo button */
    document.querySelectorAll('[data-action="sync-scada"]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var icon = btn.querySelector('i');
        if (icon) icon.classList.add('spin-once');
        btn.disabled = true;
        setTimeout(function () {
          btn.disabled = false;
          if (icon) icon.classList.remove('spin-once');
          hgToast('SCADA synchronized', 'Inverters, BESS BMS, and weather station refreshed. All values are demo data.', 'success');
        }, 700);
      });
    });
  }

  /* ---------------- KPI hydration + live drift ---------------- */
  var live = null;
  function initKpis() {
    var s = D.snapshot || {};
    var b = D.bess || {};
    live = {
      pvAcKw: s.pvAcKw, pvDcKw: s.pvDcKw, loadKw: s.loadKw,
      bessChargeKw: s.bessChargeKw, irradiance: s.irradiance,
      socPct: b.socPct, energyTodayKwh: s.energyTodayKwh
    };
    var map = {
      energyToday: fmt.num(s.energyTodayKwh, 1),
      forecastToday: fmt.num(s.forecastTodayKwh),
      pvAc: fmt.num(s.pvAcKw, 1),
      pvDc: fmt.num(s.pvDcKw, 1),
      load: fmt.num(s.loadKw, 1),
      bessCharge: '+' + fmt.num(s.bessChargeKw, 0),
      irradiance: fmt.num(s.irradiance),
      prYesterday: fmt.num(s.prYesterdayPct, 1),
      prToday: fmt.num(s.prTodayPct, 1),
      co2Today: fmt.num(s.co2TodayT, 2),
      co2Lifetime: fmt.num(s.co2LifetimeT),
      soc: fmt.num(b.socPct, 0),
      stored: fmt.num(b.storedKwh, 0),
      soh: fmt.num(b.sohPct, 1),
      cycles: fmt.num(b.cycles),
      cellTemp: fmt.num(b.cellTempC, 1),
      hvac: fmt.num(b.hvacSupplyC, 1),
      selfConsumption: fmt.num(s.selfConsumptionPct, 1),
      availability: fmt.num(s.availabilityPct, 1),
      inverterEff: fmt.num(s.inverterEffPct, 1),
      ambient: fmt.num(s.ambientC, 1),
      moduleTemp: fmt.num(s.moduleC, 1)
    };
    document.querySelectorAll('[data-kpi]').forEach(function (el) {
      var key = el.getAttribute('data-kpi');
      if (map[key] !== undefined) el.textContent = map[key];
    });

    /* Gentle live drift so the SCADA view feels alive. Values stay
       clamped around the canonical snapshot and pause off-screen. */
    var tick = 0;
    setInterval(function () {
      if (document.hidden || !live) return;
      tick += 1;
      var wave = Math.sin(tick / 3) * 4 + (Math.random() - 0.5) * 3;
      live.pvAcKw = Math.max(880, Math.min(985, (s.pvAcKw || 942.8) + wave));
      live.pvDcKw = live.pvAcKw / 0.987;
      live.loadKw = Math.max(720, Math.min(805, (s.loadKw || 762.8) + Math.sin(tick / 4) * 9));
      live.bessChargeKw = Math.max(0, live.pvAcKw - live.loadKw);
      live.irradiance = Math.max(920, Math.min(1035, (s.irradiance || 982) + wave * 2.2));
      live.energyTodayKwh += live.pvAcKw * (5 / 3600);
      if (tick % 12 === 0) live.socPct = Math.min(100, live.socPct + 0.2);
      setLive('pvAc', fmt.num(live.pvAcKw, 1));
      setLive('pvDc', fmt.num(live.pvDcKw, 1));
      setLive('load', fmt.num(live.loadKw, 1));
      setLive('bessCharge', '+' + fmt.num(live.bessChargeKw, 0));
      setLive('irradiance', fmt.num(Math.round(live.irradiance)));
      setLive('energyToday', fmt.num(live.energyTodayKwh, 1));
      setLive('soc', fmt.num(live.socPct, 0));
      document.querySelectorAll('[data-flow]').forEach(function (el) {
        var k = el.getAttribute('data-flow');
        if (k === 'pv') el.textContent = fmt.num(live.pvDcKw, 1) + ' kW DC';
        if (k === 'inverter') el.textContent = fmt.num(live.pvAcKw, 1) + ' kW AC';
        if (k === 'bess') el.textContent = '+' + fmt.num(live.bessChargeKw, 0) + ' kW charging';
        if (k === 'load') el.textContent = fmt.num(live.loadKw, 1) + ' kW load';
      });
    }, 5000);
    function setLive(key, val) {
      document.querySelectorAll('[data-live="' + key + '"]').forEach(function (el) { el.textContent = val; });
    }
  }

  /* ---------------- Charts ---------------- */
  function baseChart(extra) {
    var cfg = {
      chart: { fontFamily: "'Plus Jakarta Sans', sans-serif", background: 'transparent', toolbar: { show: false }, animations: { enabled: true, easing: 'easeinout', speed: 550 } },
      grid: { borderColor: HelioTheme.grid(), strokeDashArray: 4 },
      legend: { position: 'top', horizontalAlign: 'right', fontSize: '12px' },
      dataLabels: { enabled: false }
    };
    return Object.assign(cfg, extra || {});
  }
  function renderChart(selector, options) {
    var el = document.querySelector(selector);
    if (!el || typeof ApexCharts === 'undefined') return null;
    var chart = new ApexCharts(el, options);
    var rendered = chart.render();
    /* Register for theme recoloring only after the first render settles:
       calling updateOptions mid-render can race ApexCharts internals. */
    if (rendered && typeof rendered.then === 'function') {
      rendered.then(function () { HelioTheme.register(chart); }).catch(function () {});
    } else {
      HelioTheme.register(chart);
    }
    return chart;
  }

  function initCharts() {
    var g = D.generationToday || {};
    renderChart('#genChart', baseChart({
      series: [
        { name: 'Generation (kW)', type: 'area', data: g.generationKw || [] },
        { name: 'Forecast (kW)', type: 'line', data: g.forecastKw || [] },
        { name: 'Irradiance (W/m²)', type: 'line', data: g.irradiance || [] }
      ],
      chart: Object.assign(baseChart().chart, { height: 320, type: 'line' }),
      colors: ['#f59e0b', '#94a3b8', '#06b6d4'],
      stroke: { width: [2.5, 2, 2.5], curve: 'smooth', dashArray: [0, 6, 0] },
      fill: { type: ['gradient', 'solid', 'solid'], gradient: { shadeIntensity: 1, opacityFrom: 0.35, opacityTo: 0.04 } },
      markers: { size: [3, 0, 3] },
      xaxis: { categories: g.labels || [], labels: { rotate: -45, hideOverlappingLabels: true, style: { fontSize: '10px' } } },
      yaxis: [
        { seriesName: ['Generation (kW)', 'Forecast (kW)'], title: { text: 'Power (kW)' }, min: 0, max: 1100, tickAmount: 6, labels: { formatter: function (v) { return Math.round(v); } } },
        { seriesName: ['Irradiance (W/m²)'], opposite: true, title: { text: 'Irradiance (W/m²)' }, min: 0, max: 1200, tickAmount: 6, labels: { formatter: function (v) { return Math.round(v); } } }
      ],
      tooltip: { shared: true, intersect: false }
    }));

    var b = D.bess || {};
    renderChart('#socGauge', {
      series: [b.socPct || 86],
      chart: { height: 250, type: 'radialBar', background: 'transparent', fontFamily: "'Plus Jakarta Sans', sans-serif" },
      plotOptions: { radialBar: { startAngle: -135, endAngle: 135, hollow: { size: '68%' }, track: { background: 'rgba(148,163,184,0.18)' }, dataLabels: { name: { show: true, fontSize: '13px', offsetY: -8 }, value: { show: true, fontSize: '30px', fontWeight: 800, offsetY: 6, formatter: function (v) { return v + '%'; } } } } },
      fill: { type: 'gradient', gradient: { shade: 'dark', type: 'horizontal', gradientToColors: ['#14b8a6'], stops: [0, 100] }, colors: ['#0f766e'] },
      stroke: { lineCap: 'round' },
      labels: ['State of Charge']
    });
    renderChart('#sohGauge', {
      series: [b.sohPct || 98.2],
      chart: { height: 210, type: 'radialBar', background: 'transparent', fontFamily: "'Plus Jakarta Sans', sans-serif" },
      plotOptions: { radialBar: { startAngle: -135, endAngle: 135, hollow: { size: '66%' }, track: { background: 'rgba(148,163,184,0.18)' }, dataLabels: { name: { show: true, fontSize: '12px', offsetY: -6 }, value: { show: true, fontSize: '24px', fontWeight: 800, offsetY: 4, formatter: function (v) { return Number(v).toFixed(1) + '%'; } } } } },
      fill: { colors: ['#10b981'] },
      stroke: { lineCap: 'round' },
      labels: ['State of Health']
    });

    var mix = D.energyMixToday || {};
    renderChart('#mixDonut', baseChart({
      series: mix.kwh || [],
      labels: mix.labels || [],
      chart: Object.assign(baseChart().chart, { height: 270, type: 'donut' }),
      colors: ['#f59e0b', '#14b8a6', '#06b6d4'],
      plotOptions: { pie: { donut: { size: '62%', labels: { show: true, name: { fontSize: '13px' }, value: { fontSize: '17px', fontWeight: 800 }, total: { show: true, label: 'Today', fontSize: '13px', formatter: function () { return fmt.num((D.snapshot || {}).energyTodayKwh, 0) + ' kWh'; } } } } } },
      tooltip: { y: { formatter: function (v) { return fmt.num(v, 1) + ' kWh'; } } }
    }));

    var blocks = D.blocks || [];
    renderChart('#blockChart', baseChart({
      series: [{ name: 'DC power (kW)', data: blocks.map(function (x) { return x.kw; }) }],
      chart: Object.assign(baseChart().chart, { height: 260, type: 'bar' }),
      colors: ['#f59e0b'],
      plotOptions: { bar: { borderRadius: 6, columnWidth: '52%', distributed: true } },
      xaxis: { categories: blocks.map(function (x) { return 'Block ' + x.id; }) },
      yaxis: { title: { text: 'kW DC' } },
      tooltip: { y: { formatter: function (v) { return fmt.num(v, 1) + ' kW'; } } }
    }));

    var soc = (D.bess || {}).socCurve || {};
    renderChart('#socCurve', baseChart({
      series: [
        { name: 'Actual SoC (%)', type: 'area', data: soc.actual || [] },
        { name: 'Forecast SoC (%)', type: 'line', data: soc.forecast || [] }
      ],
      chart: Object.assign(baseChart().chart, { height: 300, type: 'line' }),
      colors: ['#14b8a6', '#94a3b8'],
      stroke: { width: [2.5, 2], curve: 'smooth', dashArray: [0, 6] },
      fill: { type: ['gradient', 'solid'], gradient: { opacityFrom: 0.3, opacityTo: 0.04 } },
      xaxis: { categories: soc.labels || [], labels: { rotate: -45, hideOverlappingLabels: true, style: { fontSize: '10px' } } },
      yaxis: { min: 0, max: 100, title: { text: 'SoC (%)' } },
      tooltip: { y: { formatter: function (v) { return v === null ? '—' : v + '%'; } } }
    }));

    var racks = (D.bess || {}).racks || [];
    renderChart('#rackChart', baseChart({
      series: [
        { name: 'Stored (kWh)', type: 'column', data: racks.map(function (r) { return r.kwh; }) },
        { name: 'Cell delta (mV)', type: 'line', data: racks.map(function (r) { return r.deltaMv; }) }
      ],
      chart: Object.assign(baseChart().chart, { height: 280, type: 'line' }),
      colors: ['#0f766e', '#f59e0b'],
      stroke: { width: [0, 3], curve: 'smooth' },
      markers: { size: [0, 4] },
      plotOptions: { bar: { borderRadius: 6, columnWidth: '48%' } },
      xaxis: { categories: racks.map(function (r) { return r.id; }) },
      yaxis: [
        { seriesName: ['Stored (kWh)'], title: { text: 'Stored (kWh)' }, min: 0, max: 125 },
        { seriesName: ['Cell delta (mV)'], opposite: true, title: { text: 'Delta (mV)' }, min: 0, max: 60 }
      ]
    }));

    var bill = D.billing || {};
    var months = bill.months || [];
    renderChart('#billingChart', baseChart({
      series: [
        { name: 'Self-consumed solar', data: months.map(function (m) { return m.selfConsumed; }) },
        { name: 'Exported', data: months.map(function (m) { return m.exported; }) },
        { name: 'Grid import', data: months.map(function (m) { return m.imported; }) }
      ],
      chart: Object.assign(baseChart().chart, { height: 320, type: 'bar', stacked: true }),
      colors: ['#f59e0b', '#14b8a6', '#64748b'],
      plotOptions: { bar: { borderRadius: 4, columnWidth: '55%' } },
      xaxis: { categories: months.map(function (m) { return m.period.replace(' 2026', '').replace(' (1–19)', '*'); }) },
      yaxis: { title: { text: 'kWh / month' }, labels: { formatter: function (v) { return fmt.num(v / 1000, 0) + 'k'; } } },
      tooltip: { y: { formatter: function (v) { return fmt.num(v) + ' kWh'; } } }
    }));

    var r = D.reports || {};
    renderChart('#dailyChart', baseChart({
      series: [
        { name: 'Production (kWh)', type: 'column', data: r.dailyKwh || [] },
        { name: 'Today forecast', type: 'line', data: r.dailyForecastKwh || [] }
      ],
      chart: Object.assign(baseChart().chart, { height: 300, type: 'line' }),
      colors: ['#f59e0b', '#06b6d4'],
      stroke: { width: [0, 3], curve: 'smooth' },
      markers: { size: [0, 5] },
      plotOptions: { bar: { borderRadius: 5, columnWidth: '58%' } },
      xaxis: { categories: r.dailyLabels || [], labels: { rotate: -45, hideOverlappingLabels: true, style: { fontSize: '10px' } } },
      yaxis: { title: { text: 'kWh / day' }, labels: { formatter: function (v) { return fmt.num(v); } } }
    }));
    renderChart('#monthlyChart', baseChart({
      series: [
        { name: 'Generated', data: r.monthlyGenerated || [] },
        { name: 'Self-consumed', data: r.monthlySelf || [] }
      ],
      chart: Object.assign(baseChart().chart, { height: 280, type: 'bar' }),
      colors: ['#f59e0b', '#0f766e'],
      plotOptions: { bar: { borderRadius: 5, columnWidth: '55%' } },
      xaxis: { categories: r.monthlyLabels || [] },
      yaxis: { labels: { formatter: function (v) { return fmt.num(v / 1000, 0) + 'k'; } } },
      tooltip: { y: { formatter: function (v) { return fmt.num(v) + ' kWh'; } } }
    }));
    renderChart('#prChart', baseChart({
      series: [{ name: 'Performance Ratio (%)', data: r.prPct || [] }],
      chart: Object.assign(baseChart().chart, { height: 260, type: 'line' }),
      colors: ['#06b6d4'],
      stroke: { width: 3, curve: 'smooth' },
      markers: { size: 4 },
      xaxis: { categories: r.prLabels || [] },
      yaxis: { min: 78, max: 87, title: { text: 'PR (%)' } },
      annotations: { yaxis: [{ y: 80, borderColor: '#f59e0b', strokeDashArray: 5, label: { text: 'IEC target 80%', style: { color: '#fff', background: '#d97706' } } }] }
    }));

    renderChart('#demoChart', baseChart({
      series: [
        { name: 'PV', data: [42, 172, 398, 618, 752, 815, 943] },
        { name: 'Load', data: [610, 648, 702, 731, 748, 755, 763] }
      ],
      chart: Object.assign(baseChart().chart, { height: 240, type: 'area' }),
      colors: ['#f59e0b', '#14b8a6'],
      stroke: { width: 2.5, curve: 'smooth' },
      fill: { type: 'gradient', gradient: { opacityFrom: 0.3, opacityTo: 0.04 } },
      xaxis: { categories: ['06:00', '07:00', '08:00', '09:00', '10:00', '11:00', '11:42'] }
    }));
  }

  /* ---------------- Deterministic string dataset ---------------- */
  function seededStrings() {
    var seed = 20261219;
    function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
    var blockRanges = [
      { block: 'A', from: 1, to: 36 }, { block: 'B', from: 37, to: 68 },
      { block: 'C', from: 69, to: 96 }, { block: 'D', from: 97, to: 120 }
    ];
    var overrides = {
      37: { vmp: 598.2, imp: 10.73, kw: 6.42, status: 'Shading', cls: 'fault' },
      58: { vmp: 621.4, imp: 11.31, kw: 7.03, status: 'Soiling watch', cls: 'warn' },
      91: { vmp: 633.8, imp: 11.55, kw: 7.32, status: 'Connector hot', cls: 'warn' }
    };
    var out = [];
    blockRanges.forEach(function (rg) {
      for (var n = rg.from; n <= rg.to; n++) {
        var id = 'STR-' + String(n).padStart(3, '0');
        var mppt = 'MPPT-' + String(Math.floor((n - 1) / 2.5) + 1).padStart(2, '0');
        var inv = 'INV-0' + (Math.floor((n - 1) / 30) + 1);
        if (overrides[n]) {
          var o = overrides[n];
          out.push({ n: n, id: id, block: rg.block, inv: inv, mppt: mppt, vmp: o.vmp, imp: o.imp, kw: o.kw, status: o.status, cls: o.cls });
        } else {
          var vmp = 636 + rnd() * 17;
          var imp = 11.9 + rnd() * 1.5;
          var kw = Math.round((vmp * imp / 1000) * 100) / 100;
          out.push({ n: n, id: id, block: rg.block, inv: inv, mppt: mppt, vmp: Math.round(vmp * 10) / 10, imp: Math.round(imp * 100) / 100, kw: kw, status: 'Optimal', cls: 'ok' });
        }
      }
    });
    return out;
  }

  function initStringTable() {
    var tbody = document.getElementById('stringTableBody');
    if (!tbody) return;
    var strings = seededStrings();
    var search = document.getElementById('stringSearch');
    var filter = document.getElementById('stringFilter');
    var pager = document.getElementById('stringPager');
    var countEl = document.getElementById('stringCount');
    var page = 1;
    var perPage = 10;

    function filtered() {
      var q = search ? search.value.trim().toLowerCase() : '';
      var f = filter ? filter.value : 'all';
      return strings.filter(function (s) {
        var matchQ = !q || s.id.toLowerCase().indexOf(q) !== -1 || ('block ' + s.block.toLowerCase()).indexOf(q) !== -1 || s.mppt.toLowerCase().indexOf(q) !== -1;
        var matchF = f === 'all' || (f === 'alerts' ? s.cls !== 'ok' : s.block === f);
        return matchQ && matchF;
      });
    }
    function badge(s) {
      var cls = s.cls === 'ok' ? 'ok' : (s.cls === 'fault' ? 'fault' : 'warn');
      return '<span class="energy-badge ' + cls + '">' + s.status + '</span>';
    }
    function render() {
      var rows = filtered();
      var pages = Math.max(1, Math.ceil(rows.length / perPage));
      if (page > pages) page = pages;
      var slice = rows.slice((page - 1) * perPage, page * perPage);
      tbody.innerHTML = slice.map(function (s) {
        var dev = ((s.kw - 7.96) / 7.96 * 100);
        return '<tr><td><strong>' + s.id + '</strong></td><td>Block ' + s.block + '</td><td>' + s.inv + ' · ' + s.mppt + '</td>' +
          '<td>' + fmt.num(s.vmp, 1) + ' V</td><td>' + fmt.num(s.imp, 2) + ' A</td>' +
          '<td><strong>' + fmt.num(s.kw, 2) + ' kW</strong></td>' +
          '<td class="' + (dev < -8 ? 'text-danger fw-bold' : 'text-muted') + '">' + (dev >= 0 ? '+' : '') + dev.toFixed(1) + '%</td>' +
          '<td>' + badge(s) + '</td>' +
          '<td><a class="btn btn-sm btn-outline-secondary" href="panel-detail.html">Inspect</a></td></tr>';
      }).join('') || '<tr><td colspan="9" class="text-center text-muted py-4">No strings match this filter.</td></tr>';
      if (countEl) countEl.textContent = 'Showing ' + slice.length + ' of ' + rows.length + ' strings (120 total)';
      if (pager) {
        var html = '<button class="btn btn-sm btn-outline-secondary" data-page="prev" ' + (page === 1 ? 'disabled' : '') + '>Previous</button>';
        html += '<span class="mx-2 small">Page ' + page + ' of ' + pages + '</span>';
        html += '<button class="btn btn-sm btn-outline-secondary" data-page="next" ' + (page === pages ? 'disabled' : '') + '>Next</button>';
        pager.innerHTML = html;
        pager.querySelectorAll('button[data-page]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            page += btn.getAttribute('data-page') === 'next' ? 1 : -1;
            render();
          });
        });
      }
    }
    if (search) search.addEventListener('input', function () { page = 1; render(); });
    if (filter) filter.addEventListener('change', function () { page = 1; render(); });
    render();

    var exportBtn = document.getElementById('exportStrings');
    if (exportBtn) {
      exportBtn.addEventListener('click', function () {
        var csv = 'String,Block,Inverter,MPPT,Vmp (V),Imp (A),Power (kW),Status\n' + strings.map(function (s) {
          return [s.id, s.block, s.inv, s.mppt, s.vmp, s.imp, s.kw, s.status].join(',');
        }).join('\n');
        downloadCsv('heliogrid-strings.csv', csv);
        hgToast('Export ready', 'heliogrid-strings.csv downloaded with all 120 strings.', 'success');
      });
    }
  }

  function downloadCsv(filename, text) {
    var blob = new Blob([text], { type: 'text/csv;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 800);
  }

  /* ---------------- MPPT matrix ---------------- */
  function initMatrix() {
    var wrap = document.getElementById('mpptMatrix');
    if (!wrap) return;
    var html = '';
    for (var i = 1; i <= 48; i++) {
      var inv = Math.floor((i - 1) / 12) + 1;
      var kw = 19.9 + Math.sin(i * 1.7) * 1.1;
      var cls = 'optimal';
      var note = 'OK';
      if (i === 15) { cls = 'derated'; kw = 15.8; note = 'STR-037'; }
      if (i === 24) { cls = 'warning'; kw = 17.9; note = 'STR-058'; }
      if (i === 37) { cls = 'warning'; kw = 18.4; note = 'STR-091'; }
      html += '<div class="string-cell ' + cls + '" title="INV-0' + inv + ' · MPPT-' + String(i).padStart(2, '0') + ' — ' + kw.toFixed(1) + ' kW">M' + String(i).padStart(2, '0') + '<small>' + kw.toFixed(1) + ' kW · ' + note + '</small></div>';
    }
    wrap.innerHTML = html;
  }

  /* ---------------- IV curve (local SVG) ---------------- */
  function ivPoint(v, voc, isc, knee) {
    /* Smooth single-diode style curve with a soft knee. */
    var x = Math.min(1, Math.max(0, v / voc));
    var i = isc * (1 - Math.pow(x, knee));
    return Math.max(0, i);
  }
  function initIvCurve() {
    var svg = document.getElementById('ivCurveSvg');
    if (!svg) return;
    var W = 640, H = 360, L = 56, R = 18, T = 16, B = 44;
    var pw = W - L - R, ph = H - T - B;
    var voc = 812, iscMax = 15;
    function X(v) { return L + (v / voc) * pw; }
    function Y(i) { return T + ph - (i / iscMax) * ph; }
    function path(fn) {
      var d = '';
      for (var v = 0; v <= voc; v += 8) {
        d += (v === 0 ? 'M' : 'L') + X(v).toFixed(1) + ' ' + Y(fn(v)).toFixed(1) + ' ';
      }
      return d;
    }
    function refI(v) { return ivPoint(v, voc, 13.9, 14); }
    function shadedI(v) {
      /* Bypass-diode step near 480 V for the shaded string. */
      var base = ivPoint(v, 796, 12.6, 13);
      if (v > 470 && v < 620) base -= 1.85 * Math.sin((v - 470) / 150 * Math.PI * 0.5);
      if (v >= 620) base -= 1.85;
      return Math.max(0, base);
    }
    function powerPath(fn, scale) {
      var d = '';
      for (var v = 0; v <= voc; v += 8) {
        var p = v * fn(v) / 1000; /* kW */
        var y = T + ph - (p / scale) * ph;
        d += (v === 0 ? 'M' : 'L') + X(v).toFixed(1) + ' ' + y.toFixed(1) + ' ';
      }
      return d;
    }
    var grid = '';
    [0, 200, 400, 600, 800].forEach(function (v) {
      grid += '<line class="iv-grid" x1="' + X(v) + '" y1="' + T + '" x2="' + X(v) + '" y2="' + (T + ph) + '"/>' +
        '<text class="iv-label" x="' + X(v) + '" y="' + (H - 24) + '" text-anchor="middle">' + v + '</text>';
    });
    [0, 3, 6, 9, 12, 15].forEach(function (i) {
      grid += '<line class="iv-grid" x1="' + L + '" y1="' + Y(i) + '" x2="' + (L + pw) + '" y2="' + Y(i) + '"/>' +
        '<text class="iv-label" x="' + (L - 8) + '" y="' + (Y(i) + 4) + '" text-anchor="end">' + i + '</text>';
    });
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.innerHTML =
      grid +
      '<line class="iv-axis" x1="' + L + '" y1="' + T + '" x2="' + L + '" y2="' + (T + ph) + '"/>' +
      '<line class="iv-axis" x1="' + L + '" y1="' + (T + ph) + '" x2="' + (L + pw) + '" y2="' + (T + ph) + '"/>' +
      '<path class="iv-power" d="' + powerPath(refI, 9) + '"/>' +
      '<path class="iv-curve-ref" d="' + path(refI) + '"/>' +
      '<path class="iv-curve" d="' + path(shadedI) + '"/>' +
      '<circle class="iv-mpp-dot" cx="' + X(598) + '" cy="' + Y(shadedI(598)) + '" r="6"/>' +
      '<circle class="iv-mpp-dot" cx="' + X(642) + '" cy="' + Y(refI(642)) + '" r="5" style="fill:#06b6d4"/>' +
      '<text class="iv-label" x="' + (X(598) - 10) + '" y="' + (Y(shadedI(598)) + 24) + '" text-anchor="end" style="font-weight:700">STR-037 MPP 6.42 kW</text>' +
      '<text class="iv-label" x="' + (X(642) + 12) + '" y="' + (Y(refI(642)) - 14) + '" style="font-weight:700">Reference MPP 7.96 kW</text>' +
      '<text class="iv-label" x="' + (L + pw / 2) + '" y="' + (H - 6) + '" text-anchor="middle">String voltage (V)</text>' +
      '<text class="iv-label" x="14" y="' + (T + ph / 2) + '" text-anchor="middle" transform="rotate(-90 14 ' + (T + ph / 2) + ')">Current (A) · Power (kW, teal)</text>';

    var runBtn = document.getElementById('runIvBtn');
    if (runBtn) {
      runBtn.addEventListener('click', function () {
        runBtn.disabled = true;
        runBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-1" aria-hidden="true"></span>Tracing…';
        setTimeout(function () {
          runBtn.disabled = false;
          runBtn.innerHTML = '<i class="bi bi-graph-up me-1"></i>Run IV trace';
          hgToast('IV trace complete', 'STR-037 shows a bypass-diode step at ~480 V. Pmax 6.42 kW vs 7.96 kW reference. Demo result.', 'warning');
        }, 900);
      });
    }
  }

  /* ---------------- Billing table + ROI calculator ---------------- */
  function monthBenefit(m) {
    var tariff = (D.billing || {}).tariffIdr || 1445;
    var credit = tariff * ((D.billing || {}).exportCreditPct || 65) / 100;
    return m.selfConsumed * tariff + m.exported * credit;
  }
  function initBilling() {
    var tbody = document.getElementById('billingTableBody');
    if (tbody) {
      var months = (D.billing || {}).months || [];
      tbody.innerHTML = months.map(function (m) {
        var benefit = monthBenefit(m);
        var billWithout = m.consumption * ((D.billing || {}).tariffIdr || 1445);
        var billWith = m.imported * ((D.billing || {}).tariffIdr || 1445) - m.exported * ((D.billing || {}).tariffIdr || 1445) * 0.65;
        var statusCls = m.status === 'Settled' ? 'ok' : 'info';
        return '<tr><td><strong>' + m.period + '</strong></td><td>' + fmt.num(m.consumption) + '</td><td>' + fmt.num(m.generated) + '</td>' +
          '<td>' + fmt.num(m.selfConsumed) + '</td><td>' + fmt.num(m.exported) + '</td><td>' + fmt.num(m.imported) + '</td>' +
          '<td>' + fmt.idrFull(billWithout) + '</td><td>' + fmt.idrFull(billWith) + '</td>' +
          '<td><strong class="text-success">' + fmt.idrFull(benefit) + '</strong></td>' +
          '<td><span class="energy-badge ' + statusCls + '">' + m.status + '</span></td></tr>';
      }).join('');
      var totalEl = document.getElementById('billingTotalBenefit');
      if (totalEl) {
        var total = months.reduce(function (a, m) { return a + monthBenefit(m); }, 0);
        totalEl.textContent = fmt.idr(total);
        var usdEl = document.getElementById('billingTotalUsd');
        if (usdEl) usdEl.textContent = fmt.usd(total);
      }
      var dec = months[months.length - 1];
      var decEl = document.getElementById('billingDecBenefit');
      if (decEl && dec) decEl.textContent = fmt.idr(monthBenefit(dec));
    }

    var form = document.getElementById('roiForm');
    if (!form) return;
    var defaults = D.roiDefaults || {};
    function val(id, fallback) {
      var el = document.getElementById(id);
      var n = el ? parseFloat(el.value) : NaN;
      return isNaN(n) ? fallback : n;
    }
    function compute() {
      var cap = val('roiCapacity', defaults.capacityKwp);
      var capexPer = val('roiCapex', defaults.capexPerKwpIdr);
      var yld = val('roiYield', defaults.yieldKwhPerKwp);
      var tariff = val('roiTariff', defaults.tariffIdr);
      var selfPct = val('roiSelf', defaults.selfConsumptionPct) / 100;
      var exportPct = val('roiExport', defaults.exportCreditPct) / 100;
      var deg = val('roiDegradation', defaults.degradationPct) / 100;
      var omPct = val('roiOm', defaults.omPctOfCapex) / 100;
      var esc = val('roiEscalation', defaults.tariffEscalationPct) / 100;
      var years = Math.max(5, Math.min(30, Math.round(val('roiYears', defaults.years))));
      var capex = cap * capexPer;
      var labels = [], cumulative = [], cashflows = [-capex];
      var cum = -capex, payback = null, totalGen = 0, totalSavings = 0;
      for (var y = 1; y <= years; y++) {
        var gen = cap * yld * Math.pow(1 - deg, y - 1);
        var t = tariff * Math.pow(1 + esc, y - 1);
        var savings = gen * selfPct * t + gen * (1 - selfPct) * t * exportPct;
        var net = savings - capex * omPct;
        totalGen += gen; totalSavings += savings;
        var prev = cum;
        cum += net;
        cashflows.push(net);
        if (payback === null && cum >= 0) payback = (y - 1) + (-prev / net);
        labels.push('Year ' + y);
        cumulative.push(Math.round(cum));
      }
      /* IRR by bisection on NPV. */
      function npv(rate) {
        return cashflows.reduce(function (a, cf, i) { return a + cf / Math.pow(1 + rate, i); }, 0);
      }
      var lo = -0.5, hi = 1.5, irr = null;
      if (npv(lo) > 0 && npv(hi) < 0) {
        for (var k = 0; k < 60; k++) {
          var mid = (lo + hi) / 2;
          if (npv(mid) > 0) lo = mid; else hi = mid;
        }
        irr = (lo + hi) / 2 * 100;
      }
      var year1Gen = cap * yld;
      var year1Savings = year1Gen * selfPct * tariff + year1Gen * (1 - selfPct) * tariff * exportPct;
      setText('roiCapexOut', fmt.idr(capex) + ' · ' + fmt.usd(capex));
      setText('roiPaybackOut', payback === null ? '> ' + years + ' years' : payback.toFixed(1) + ' years');
      setText('roiYear1Out', fmt.idr(year1Savings) + ' / yr');
      setText('roiLifetimeOut', fmt.idr(cum) + ' net');
      setText('roiIrrOut', irr === null ? '—' : irr.toFixed(1) + '%');
      setText('roiGenOut', fmt.num(Math.round(totalGen / 1000)) + ' MWh / ' + years + ' yrs');
      setText('roiCo2Out', fmt.num(Math.round(totalGen * 0.8 / 1000)) + ' t CO₂ avoided');
      return { labels: labels, cumulative: cumulative };
    }
    function setText(id, text) { var el = document.getElementById(id); if (el) el.textContent = text; }
    var roiChart = null;
    function draw() {
      var res = compute();
      var opts = baseChart({
        series: [{ name: 'Cumulative net cash flow', data: res.cumulative }],
        chart: Object.assign(baseChart().chart, { height: 280, type: 'area' }),
        colors: ['#14b8a6'],
        stroke: { width: 2.5, curve: 'smooth' },
        fill: { type: 'gradient', gradient: { opacityFrom: 0.3, opacityTo: 0.04 } },
        xaxis: { categories: res.labels, tickAmount: 6 },
        yaxis: { labels: { formatter: function (v) { return fmt.idr(v); } } },
        tooltip: { y: { formatter: function (v) { return fmt.idrFull(v); } } },
        annotations: { yaxis: [{ y: 0, borderColor: '#f59e0b', strokeDashArray: 5, label: { text: 'Break-even', style: { color: '#fff', background: '#d97706' } } }] }
      });
      var el = document.querySelector('#roiChart');
      if (!el || typeof ApexCharts === 'undefined') return;
      if (roiChart) { roiChart.updateOptions(opts); }
      else {
        roiChart = new ApexCharts(el, opts);
        var rendered = roiChart.render();
        if (rendered && typeof rendered.then === 'function') {
          rendered.then(function () { HelioTheme.register(roiChart); }).catch(function () {});
        } else HelioTheme.register(roiChart);
      }
    }
    form.querySelectorAll('input, select').forEach(function (input) {
      input.addEventListener('input', draw);
      input.addEventListener('change', draw);
    });
    var resetBtn = document.getElementById('roiReset');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        Object.keys(defaults).forEach(function (key) {
          var map = { capacityKwp: 'roiCapacity', capexPerKwpIdr: 'roiCapex', yieldKwhPerKwp: 'roiYield', tariffIdr: 'roiTariff', selfConsumptionPct: 'roiSelf', exportCreditPct: 'roiExport', degradationPct: 'roiDegradation', omPctOfCapex: 'roiOm', tariffEscalationPct: 'roiEscalation', years: 'roiYears' };
          var el = document.getElementById(map[key]);
          if (el) el.value = defaults[key];
        });
        draw();
        hgToast('Calculator reset', 'Defaults restored for the 1.2 MWp demo plant.', 'info');
      });
    }
    draw();
  }

  /* ---------------- Reports exports ---------------- */
  function initReports() {
    var dailyBtn = document.getElementById('exportDailyCsv');
    if (dailyBtn) {
      dailyBtn.addEventListener('click', function () {
        var r = D.reports || {};
        var csv = 'Date,Production (kWh)\n' + (r.dailyLabels || []).map(function (d, i) { return d + ' 2026,' + r.dailyKwh[i]; }).join('\n');
        downloadCsv('heliogrid-daily-production.csv', csv);
        hgToast('Daily export ready', 'heliogrid-daily-production.csv downloaded (14 days).', 'success');
      });
    }
    var monthlyBtn = document.getElementById('exportMonthlyCsv');
    if (monthlyBtn) {
      monthlyBtn.addEventListener('click', function () {
        var months = (D.billing || {}).months || [];
        var csv = 'Period,Consumption (kWh),Generated (kWh),Self-consumed (kWh),Exported (kWh),Imported (kWh),Benefit (IDR)\n' +
          months.map(function (m) { return [m.period, m.consumption, m.generated, m.selfConsumed, m.exported, m.imported, Math.round(monthBenefit(m))].join(','); }).join('\n');
        downloadCsv('heliogrid-monthly-energy.csv', csv);
        hgToast('Monthly export ready', 'heliogrid-monthly-energy.csv downloaded (5 periods).', 'success');
      });
    }
    var printBtn = document.getElementById('printReport');
    if (printBtn) printBtn.addEventListener('click', function () { window.print(); });
  }

  /* ---------------- Settings ---------------- */
  function initSettings() {
    var form = document.getElementById('settingsForm');
    if (!form) return;
    var KEY = 'heliogrid-settings';
    try {
      var saved = JSON.parse(localStorage.getItem(KEY) || '{}');
      Object.keys(saved).forEach(function (name) {
        var el = form.querySelector('[name="' + name + '"]');
        if (!el) return;
        if (el.type === 'checkbox') el.checked = !!saved[name];
        else el.value = saved[name];
      });
    } catch (e) {}
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = {};
      form.querySelectorAll('[name]').forEach(function (el) {
        data[el.name] = el.type === 'checkbox' ? el.checked : el.value;
      });
      try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (err) {}
      hgToast('Settings saved', 'Demo settings stored in this browser. Connect your backend to persist them per plant.', 'success');
    });
    var reset = document.getElementById('settingsReset');
    if (reset) {
      reset.addEventListener('click', function () {
        try { localStorage.removeItem(KEY); } catch (e) {}
        form.reset();
        hgToast('Settings reset', 'Demo defaults restored. Reload the page to see factory values.', 'info');
      });
    }
  }

  /* ---------------- Login + copy helpers + misc actions ---------------- */
  function initMisc() {
    var loginForm = document.getElementById('loginForm');
    if (loginForm) {
      var toggle = document.getElementById('togglePassword');
      var pwd = document.getElementById('loginPassword');
      if (toggle && pwd) {
        toggle.addEventListener('click', function () {
          var show = pwd.type === 'password';
          pwd.type = show ? 'text' : 'password';
          toggle.innerHTML = '<i class="bi ' + (show ? 'bi-eye-slash' : 'bi-eye') + '"></i>';
          toggle.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
        });
      }
      loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        hgToast('Demo sign-in', 'This template ships without authentication. Redirecting to the Control Center…', 'success');
        setTimeout(function () { window.location.href = 'index.html'; }, 800);
      });
    }

    document.querySelectorAll('[data-copy]').forEach(function (el) {
      el.addEventListener('click', function () {
        var text = el.getAttribute('data-copy');
        function done() { hgToast('Copied', text + ' copied to clipboard.', 'success'); }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done).catch(function () { hgToast('Copy', text, 'info'); });
        } else hgToast('Copy', text, 'info');
      });
    });

    document.querySelectorAll('[data-action="demo-toast"]').forEach(function (el) {
      el.addEventListener('click', function () {
        hgToast(el.getAttribute('data-toast-title') || 'Demo action', el.getAttribute('data-toast-body') || 'Wire this control to your SCADA backend.', 'info');
      });
    });

    /* Icon search on the design-system page */
    var iconSearch = document.getElementById('iconSearch');
    if (iconSearch) {
      iconSearch.addEventListener('input', function () {
        var q = iconSearch.value.trim().toLowerCase();
        document.querySelectorAll('.hg-icon-tile').forEach(function (tile) {
          tile.style.display = tile.textContent.toLowerCase().indexOf(q) === -1 ? 'none' : '';
        });
      });
    }
  }

  onReady(function () {
    HelioTheme.init();
    initShell();
    initKpis();
    initCharts();
    initStringTable();
    initMatrix();
    initIvCurve();
    initBilling();
    initReports();
    initSettings();
    initMisc();
  });
})();
