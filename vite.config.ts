import { defineConfig } from 'vite'
export default defineConfig(({ mode }) => ({
  base: './',
  cacheDir: mode === 'test' ? 'node_modules/.vite-test' : undefined,
  server: { host: '127.0.0.1', port: 5175, strictPort: true },
  build: { outDir: 'gallery-dist' },
}))
