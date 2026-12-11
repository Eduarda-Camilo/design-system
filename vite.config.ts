import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
import { libraryEntries } from './scripts/library-entries.mjs';

// Dois modos: `vite` / `vite preview` servem o playground; `vite build` gera a biblioteca em lib/.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  root: command === 'serve' ? 'playground' : undefined,
  server: { port: 5173, strictPort: true, fs: { allow: ['..'] } },
  build: {
    outDir: resolve(import.meta.dirname, 'lib'),
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: {
      entry: Object.fromEntries(
        Object.entries(libraryEntries).map(([name, source]) => [name, resolve(import.meta.dirname, source)]),
      ),
      fileName: (format, entryName) => `${entryName}.${format === 'cjs' ? 'cjs' : 'js'}`,
      cssFileName: 'styles',
    },
    rolldownOptions: {
      external: [/^react(\/.*)?$/, /^react-dom(\/.*)?$/],
      output: [
        { format: 'es', chunkFileNames: 'chunks/[name]-[hash].js' },
        { format: 'cjs', chunkFileNames: 'chunks/[name]-[hash].cjs' },
      ],
    },
  },
}));
