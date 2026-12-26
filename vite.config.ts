import { copyFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const basePath = process.env.VITE_BASE_PATH || '/';

export default defineConfig({
  base: basePath,
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'github-pages-spa-fallback',
      closeBundle() {
        const distDir = resolve(__dirname, 'dist');
        const indexHtml = resolve(distDir, 'index.html');
        const fallbackHtml = resolve(distDir, '404.html');
        if (existsSync(indexHtml)) {
          copyFileSync(indexHtml, fallbackHtml);
        }
      },
    },
  ],
  server: {
    port: 5178,
    strictPort: true,
    host: '127.0.0.1',
  },
});
