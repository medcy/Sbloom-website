import { reactRouter } from '@react-router/dev/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  plugins: [tailwindcss(), reactRouter()],
  build: {
    target: 'es2015'
  },
  server: {
    host: true,
    watch: {
      ignored: ['**/build/**', '**/rendered_page.html', '**/*.cjs']
    }
  },
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
      '@inf': path.resolve(import.meta.dirname, './src/influencer'),
    },
  },
});

