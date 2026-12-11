import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { projectRoot } from './library-entries.mjs';
const pkg = JSON.parse(readFileSync(resolve(projectRoot, 'package.json'), 'utf8'));
assert.equal(process.env.CI, 'true', 'Publicação somente pelo workflow de release.');
assert.equal(
  process.env.NPM_PUBLISH_ENABLED,
  'true',
  'Configure NPM_PUBLISH_ENABLED no repositório antes de publicar.',
);
assert.equal(
  process.env.GITHUB_REF_NAME,
  `v${pkg.version}`,
  'A tag deve coincidir exatamente com package.json.',
);
assert.ok(process.env.NODE_AUTH_TOKEN, 'NPM_TOKEN não configurado.');
assert.ok(process.env.npm_execpath);
const reports = JSON.parse(readFileSync(resolve(projectRoot, 'artifacts/pack-result.json'), 'utf8'));
for (const name of [
  '@eduarda.camilo/design-tokens',
  '@eduarda.camilo/design-system-css',
  '@eduarda.camilo/design-system',
]) {
  const report = reports.find((item) => item.name === name);
  assert.equal(report?.version, pkg.version);
  const result = spawnSync(
    process.execPath,
    [
      process.env.npm_execpath,
      'publish',
      resolve(projectRoot, 'artifacts', report.filename),
      '--access',
      'restricted',
    ],
    { cwd: projectRoot, stdio: 'inherit' },
  );
  if (result.error || result.status !== 0)
    throw result.error ?? new Error(`Publicação de ${name} falhou: ${result.status}`);
}
