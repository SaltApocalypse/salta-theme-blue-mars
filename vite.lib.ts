import { defineConfig } from 'vite'
export default defineConfig({
  build: {
    lib: { entry: 'src/index.ts', formats: ['es'], fileName: 'index', cssFileName: 'theme' },
    rollupOptions: { external: ['react', 'react/jsx-runtime', 'react-dom', 'lucide-react'] },
  },
})
