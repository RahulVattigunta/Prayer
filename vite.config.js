import { defineConfig } from 'vite';

export default defineConfig({
  // GitHub Pages serves this project site from /Prayer/.
  // Local dev and preview ignore this, so it is safe to leave set.
  base: process.env.NODE_ENV === 'production' ? '/Prayer/' : '/',
  server: {
    port: 5173,
    open: true
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets'
  }
});
