import { readdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const kebab = (name) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

// As entradas apontam para os fontes canônicos; não copiam nem alteram componentes.
export const libraryEntries = {
  index: 'src/index.ts',
  ...Object.fromEntries(
    readdirSync(resolve(projectRoot, 'src/components'), { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => [kebab(entry.name), `src/components/${entry.name}/index.ts`])
      .filter(([, source]) => existsSync(resolve(projectRoot, source))),
  ),
  icon: 'src/icons/Icon.tsx',
  theme: 'src/theme/ThemeProvider.tsx',
};

export function declarationPath(source) {
  return source.replace(/^src\//, '').replace(/\.tsx?$/, '.d.ts');
}
