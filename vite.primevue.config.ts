import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// Entrada "/primevue": só o preset, ESM, sem React. Roda depois do build principal (não limpa lib/).
export default defineConfig({
  build: {
    outDir: resolve(import.meta.dirname, 'lib'),
    emptyOutDir: false,
    copyPublicDir: false,
    lib: {
      entry: { primevue: resolve(import.meta.dirname, 'src/primevue/index.ts') },
      formats: ['es'],
      fileName: (_format, entryName) => `${entryName}.js`,
    },
    rolldownOptions: { external: [/^@primeuix\//, /^primevue(\/.*)?$/] },
  },
});
