import { defineConfig } from 'vite';

/**
 * Where the site is served from.
 *
 * Vercel, Netlify, and a plain `npm run dev` all serve from the domain
 * root, so '/' is the default and needs no configuration. GitHub Pages
 * serves a project site from a subpath instead, so the Pages workflow
 * sets BASE_PATH=/Prayer/ before building.
 */
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  base,
  server: {
    port: 5173,
    open: true
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets'
  }
});
