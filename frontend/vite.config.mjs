import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';
import autoprefixer from 'autoprefixer';

export default defineConfig({
  plugins: [react(), svgr()],
  css: { postcss: { plugins: [autoprefixer()] } },
  server: { host: true, port: 3000 },
  build: { outDir: 'build' },
});
