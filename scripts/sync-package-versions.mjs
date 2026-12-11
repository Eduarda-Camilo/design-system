import { readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { projectRoot } from './library-entries.mjs';
const pkg = JSON.parse(readFileSync(resolve(projectRoot, 'package.json'), 'utf8'));
for (const layer of ['tokens', 'ds-css']) {
  const file = resolve(projectRoot, 'packages', layer, 'package.json');
  const manifest = JSON.parse(readFileSync(file, 'utf8'));
  manifest.version = pkg.version;
  writeFileSync(file, JSON.stringify(manifest, null, 2) + '\n');
  copyFileSync(resolve(projectRoot, 'CHANGELOG.md'), resolve(projectRoot, 'packages', layer, 'CHANGELOG.md'));
}
const lockFile = resolve(projectRoot, 'package-lock.json');
const lock = JSON.parse(readFileSync(lockFile, 'utf8'));
lock.version = pkg.version;
lock.packages[''].version = pkg.version;
writeFileSync(lockFile, JSON.stringify(lock, null, 2) + '\n');
console.log(`Camadas sincronizadas em ${pkg.version}.`);
