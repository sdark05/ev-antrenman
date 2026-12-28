import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' sayesinde derlenen site GitHub Pages gibi alt klasörlerde de çalışır.
export default defineConfig({
  base: './',
  plugins: [react()],
});
