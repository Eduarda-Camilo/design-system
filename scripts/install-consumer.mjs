import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync, realpathSync, rmSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import { projectRoot } from './library-entries.mjs';
const npm = process.env.npm_execpath;
if (!npm) throw new Error('Execute com npm run consumer:install.');
const pkg = JSON.parse(readFileSync(resolve(projectRoot, 'package.json'), 'utf8'));
const name = process.argv[2] ?? 'consumer'; // `consumer` (React) ou `vue-consumer` (Vue + PrimeVue)
const root = resolve(projectRoot, 'examples', name);
const file = resolve(root, 'package.json');
const consumer = JSON.parse(readFileSync(file, 'utf8'));
const archive = `${pkg.name.replace('@', '').replace('/', '-')}-${pkg.version}.tgz`;
assert.ok(existsSync(resolve(projectRoot, 'artifacts', archive)), 'Execute npm run package:pack antes.');
consumer.dependencies[pkg.name] = `file:../../artifacts/${archive}`;
writeFileSync(file, JSON.stringify(consumer, null, 2) + '\n');
// Remove somente a cópia instalada anteriormente, validando o caminho absoluto
// antes da remoção recursiva. Nunca remove o projeto nem as dependências da origem.
const installed = resolve(root, 'node_modules/@eduarda.camilo/design-system');
assert.ok(installed.startsWith(root + sep));
if (existsSync(installed)) {
  assert.equal(realpathSync(installed), installed);
  rmSync(installed, { recursive: true });
}
const result = spawnSync(
  process.execPath,
  [
    npm,
    'install',
    '--ignore-scripts',
    '--no-audit',
    '--no-fund',
    '--package-lock=false',
    '--offline=false',
    '--cache',
    resolve(projectRoot, '.npm-cache'),
  ],
  { cwd: root, stdio: 'inherit' },
);
if (result.error) throw result.error;
if (result.status !== 0) process.exitCode = result.status ?? 1;
