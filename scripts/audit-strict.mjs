import { spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { projectRoot } from './library-entries.mjs';
mkdirSync(resolve(projectRoot, 'artifacts'), { recursive: true });
const result = spawnSync(
  process.execPath,
  [resolve(projectRoot, 'node_modules/typescript/bin/tsc'), '--noEmit', '--noUncheckedIndexedAccess'],
  { cwd: projectRoot, encoding: 'utf8' },
);
if (result.error) throw result.error;
const output = result.stdout + result.stderr;
writeFileSync(resolve(projectRoot, 'artifacts/noUncheckedIndexedAccess.txt'), output);
const errors = output.split(/\r?\n/).filter((line) => /error TS\d+/.test(line));
writeFileSync(
  resolve(projectRoot, 'artifacts/strict-audit.json'),
  JSON.stringify({ exitCode: result.status, errors: errors.length, diagnostics: errors }, null, 2),
);
console.log(
  `noUncheckedIndexedAccess: ${errors.length} diagnósticos. O strict existente foi preservado; opção adicional não foi ativada automaticamente.`,
);
