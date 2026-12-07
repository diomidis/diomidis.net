import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

function githubPagesCvRoute() {
  return {
    name: 'github-pages-cv-route',
    closeBundle() {
      const distDir = resolve(import.meta.dirname, 'dist');
      const indexHtml = resolve(distDir, 'index.html');
      const cvDir = resolve(distDir, 'cv');
      mkdirSync(cvDir, { recursive: true });
      copyFileSync(indexHtml, resolve(cvDir, 'index.html'));
      copyFileSync(indexHtml, resolve(distDir, '404.html'));
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), githubPagesCvRoute()],
  server: {
    host: '0.0.0.0',
    port: 8000,
  },
});
