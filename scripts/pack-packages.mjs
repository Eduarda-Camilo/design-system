import { spawnSync } from 'node:child_process';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { projectRoot } from './library-entries.mjs';
const npm = process.env.npm_execpath;
if (!npm) throw new Error('Execute com npm run package:pack.');
mkdirSync(resolve(projectRoot, 'artifacts'), { recursive: true });
const reports = [];
for (const target of ['.', './packages/tokens', './packages/ds-css']) {
  const result = spawnSync(
    process.execPath,
    [npm, 'pack', target, '--ignore-scripts', '--json', '--pack-destination', 'artifacts'],
    { cwd: projectRoot, encoding: 'utf8' },
  );
  if (result.error || result.status !== 0) throw result.error ?? new Error(result.stderr);
  const report = JSON.parse(result.stdout)[0];
  reports.push({
    name: report.name,
    version: report.version,
    filename: report.filename,
    size: report.size,
    unpackedSize: report.unpackedSize,
    integrity: report.integrity,
    files: report.files.length,
  });
}
const pkg = JSON.parse(readFileSync(resolve(projectRoot, 'package.json'), 'utf8'));
if (!reports.every((report) => report.version === pkg.version))
  throw new Error('Versões das camadas precisam estar sincronizadas.');
writeFileSync(resolve(projectRoot, 'artifacts/pack-result.json'), JSON.stringify(reports, null, 2));
console.log(reports);
