import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages project site: https://ansammohamed93.github.io/naseem/
export default defineConfig({
  base: '/naseem/',
  plugins: [react()],
});
