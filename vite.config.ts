import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages project site: https://ansammohamed93.github.io/naseem/
// `npm run build` writes the published bundle into docs/ (main branch /docs).
export default defineConfig({
  base: '/naseem/',
  plugins: [react()],
  build: { outDir: 'docs', emptyOutDir: true },
});
