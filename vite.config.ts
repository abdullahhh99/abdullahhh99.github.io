import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The site is served from https://abdullahhh99.github.io/ (the root),
// so the base path is "/". Built JS and CSS go to dist/static so they never
// mix with the photo, CV and favicon in public/assets.
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    assetsDir: 'static',
  },
});
