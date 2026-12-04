import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps asset paths relative so the site works inside a sub-folder
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { port: 5173 },
});