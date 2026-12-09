import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
const mocks = resolve(process.cwd(), 'tests/e2e/syncfusion/mocks');
export default defineConfig({
  plugins: [react()],
  resolve: { alias: [
    { find: 'react-router-dom', replacement: resolve(mocks, 'router.jsx') },
    { find: '../context/AuthContext.jsx', replacement: resolve(mocks, 'AuthContext.js') },
    { find: '../services/memberDashboard.js', replacement: resolve(mocks, 'memberDashboard.js') },
    { find: '../services/planReviews.js', replacement: resolve(mocks, 'planReviews.js') },
    { find: '../services/billing.js', replacement: resolve(mocks, 'billing.js') },
    { find: '../services/productUpdates.js', replacement: resolve(mocks, 'productUpdates.js') },
  ] },
  optimizeDeps: { entries: ['tests/e2e/syncfusion/sageset-fixture.jsx'] },
  server: { host: '127.0.0.1', strictPort: true },
});
