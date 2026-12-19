import { defineConfig } from 'vite';
import { resolve } from 'path';

// HelioGrid multi-page build: every template page is a Vite entry.
// Vendor libraries live in public/vendor/ and are copied to dist/ as-is,
// so the built site stays fully offline (no CDN).
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
      index: resolve(__dirname, 'index.html'),
      solar_arrays: resolve(__dirname, 'solar-arrays.html'),
      panel_detail: resolve(__dirname, 'panel-detail.html'),
      battery_storage: resolve(__dirname, 'battery-storage.html'),
      energy_billing: resolve(__dirname, 'energy-billing.html'),
      reports: resolve(__dirname, 'reports.html'),
      settings: resolve(__dirname, 'settings.html'),
      ui_elements: resolve(__dirname, 'ui-elements.html'),
      login: resolve(__dirname, 'login.html'),
      404: resolve(__dirname, '404.html'),
      documentation: resolve(__dirname, 'documentation.html')
      }
    }
  }
});
