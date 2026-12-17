import { defineConfig } from 'vite';
import { resolve } from 'path';

// Multi-page static site: each page keeps its WordPress address (/about-us/ etc.)
export default defineConfig({
  server: { host: '::', port: 8080 },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about-us/index.html'),
        programs: resolve(__dirname, 'programs/index.html'),
        impact: resolve(__dirname, 'impact/index.html'),
        gallery: resolve(__dirname, 'gallery/index.html'),
        contacts: resolve(__dirname, 'contacts/index.html'),
        notfound: resolve(__dirname, '404.html'),
      },
    },
  },
});
