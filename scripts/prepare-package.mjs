import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { libraryEntries, declarationPath, projectRoot } from './library-entries.mjs';

const manifestPath = resolve(projectRoot, 'package.json');
const pkg = JSON.parse(readFileSync(manifestPath, 'utf8'));
pkg.name = '@eduarda.camilo/design-system';
pkg.main = './lib/index.cjs';
pkg.module = './lib/index.js';
pkg.types = './lib/types/index.d.ts';
pkg.sideEffects = ['**/*.css'];
pkg.files = ['lib', 'dist', 'README.md', 'CHANGELOG.md'];
pkg.peerDependencies = { react: '>=18', 'react-dom': '>=18', '@primeuix/themes': '>=1 <3' };
pkg.peerDependenciesMeta = {
  react: { optional: true },
  'react-dom': { optional: true },
  '@primeuix/themes': { optional: true },
};
pkg.exports = Object.fromEntries(
  Object.entries(libraryEntries).map(([name, source]) => [
    name === 'index' ? '.' : `./${name}`,
    {
      import: { types: `./lib/types/${declarationPath(source)}`, default: `./lib/${name}.js` },
      require: { types: `./lib/types-cjs/${declarationPath(source)}`, default: `./lib/${name}.cjs` },
    },
  ]),
);
Object.assign(pkg.exports, {
  './styles.css': './lib/styles.css',
  './base.css': './lib/base.css',
  './tema-habilita.css': './lib/themes/tema-habilita.css',
  // Entradas por ecossistema: /react (igual ao "." de hoje), /primevue (preset, sem React) e /tokens (CSS + JSON).
  './react': pkg.exports['.'],
  './primevue': { types: './lib/types/primevue/index.d.ts', default: './lib/primevue.js' },
  './tokens': { style: './dist/css/tokens.css', default: './dist/css/tokens.css' },
  './primevue/icons.css': './dist/css/primevue-icons.css',
  './primevue/icons-compat.css': './dist/css/primevue-icons-compat.css',
  './primevue/holographic.css': './dist/css/primevue-holographic.css',
  './tokens.json': './dist/json/tokens.json',
  './tokens/*': './dist/css/*',
  './tokens/json/*': './dist/json/*',
  './tokens/scss/*': './dist/scss/*',
  './package.json': './package.json',
});
for (const name of Object.keys(libraryEntries).filter((name) => name !== 'index')) {
  pkg.exports[`./${name}/styles.css`] = `./lib/styles/${name}.css`;
}
Object.assign(pkg.scripts, {
  'package:prepare': 'node scripts/prepare-package.mjs',
  'build:lib':
    'npm run package:prepare && vite build && vite build -c vite.primevue.config.ts && tsc -p tsconfig.build.json && node scripts/prepare-types.mjs && node scripts/build-component-css.mjs',
  'test:package': 'node --test --test-isolation=none tests/packaging/verify.mjs',
  'test:package:primevue': 'node --test tests/packaging/primevue.mjs',
  'test:parity': 'node tests/parity/parity.mjs',
  'test:package:vue': 'node tests/packaging/vue-browser.mjs',
  'test:package:types': 'tsc -p tests/packaging/tsconfig.json',
  'build:layers': 'node scripts/build-layers.mjs',
  build: 'npm run build:tokens && npm run build:lib && npm run build:layers',
  'test:package:browser': 'node tests/packaging/browser.mjs',
  'consumer:install': 'node scripts/install-consumer.mjs',
  'consumer:install:vue': 'node scripts/install-consumer.mjs vue-consumer',
  'typecheck:tooling': 'tsc -p tsconfig.tooling.json',
  'test:a11y': 'playwright test tests/a11y.spec.ts tests/estrutura.spec.ts',
  'docs:generate': 'node scripts/generate-docs.mjs && node scripts/generate-component-readmes.mjs',
  'docs:check': 'tsc -p tsconfig.readmes.json',
  'storybook:generate': 'node scripts/generate-storybook.mjs',
  storybook: 'storybook dev --port 6006 --no-open --disable-telemetry',
  'storybook:build': 'storybook build --output-dir artifacts/storybook --disable-telemetry',
  'storybook:verify': 'node scripts/verify-storybook.mjs',
  lint: 'node tools/quality/node_modules/eslint/bin/eslint.js .',
  'format:check':
    'prettier --check "scripts/*.{mjs,mts}" "stories/catalog.tsx" ".storybook/**/*.{ts,tsx}" "examples/consumer/**/*.{ts,tsx,css,html,json}" "tests/packaging/*.{mjs,mts,cts,json}" "tests/a11y.spec.ts" "tests/estrutura.spec.ts" "*.config.{ts,mjs}"',
  format:
    'prettier --write "scripts/*.{mjs,mts}" "stories/catalog.tsx" ".storybook/**/*.{ts,tsx}" "examples/consumer/**/*.{ts,tsx,css,html,json}" "tests/packaging/*.{mjs,mts,cts,json}" "tests/a11y.spec.ts" "tests/estrutura.spec.ts" "*.config.{ts,mjs}"',
  'size:check': 'node scripts/check-package-size.mjs',
  'strict:audit': 'node scripts/audit-strict.mjs',
  'package:pack': 'node scripts/pack-packages.mjs',
  changeset: 'changeset',
  'version:packages': 'changeset version && node scripts/sync-package-versions.mjs',
  'release:publish': 'node scripts/publish-packages.mjs',
});
writeFileSync(manifestPath, `${JSON.stringify(pkg, null, 2)}\n`);

// Só sincroniza a identidade do pacote local; mantém todas as versões instaladas.
const lockPath = resolve(projectRoot, 'package-lock.json');
const lock = JSON.parse(readFileSync(lockPath, 'utf8'));
lock.name = pkg.name;
if (lock.packages?.['']) lock.packages[''].name = pkg.name;
writeFileSync(lockPath, `${JSON.stringify(lock, null, 2)}\n`);
console.log(`${pkg.name}: ${Object.keys(libraryEntries).length} entradas ESM/CJS configuradas.`);
