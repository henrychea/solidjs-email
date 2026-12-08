import solid from '@solidjs/vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import { emailPreviews } from './plugins/email-previews.ts';

export default defineConfig({
  base: process.env.BASE_PATH ?? '/solidjs-email/',
  plugins: [emailPreviews(), solid(), tailwindcss()],
  build: {
    target: 'es2022',
    outDir: 'dist',
    emptyOutDir: true,
  },
});
