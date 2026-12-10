import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Репозиторий опубликован как GitHub Pages project site: /Project/.
  base: '/Project/',
  build: {
    outDir: 'dist',
    sourcemap: true
  }
});
