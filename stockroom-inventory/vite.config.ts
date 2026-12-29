import { defineConfig } from 'vite';
export default defineConfig({
  base: './',
  server: { proxy: { '^/api/products(?:/[^.]*)?$': 'http://127.0.0.1:3001' }, host: '0.0.0.0' }
});
