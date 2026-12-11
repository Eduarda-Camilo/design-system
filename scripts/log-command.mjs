import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { appendFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { projectRoot } from './library-entries.mjs';

const label = process.argv[2];
assert.match(label ?? '', /^[a-z0-9-]+$/);
mkdirSync(resolve(projectRoot, 'artifacts'), { recursive: true });
const log = resolve(projectRoot, 'artifacts', `${label}.log`);
writeFileSync(log, '');
const child = spawn(process.execPath, process.argv.slice(3), {
  cwd: projectRoot,
  windowsHide: true,
});
child.stdout.on('data', (chunk) => appendFileSync(log, chunk));
child.stderr.on('data', (chunk) => appendFileSync(log, chunk));
child.on('error', (error) => appendFileSync(log, String(error)));
const status = await new Promise((done) => child.on('close', done));
console.log(`${label}: código ${status}; log em artifacts/${label}.log`);
if (status !== 0) console.error(readFileSync(log, 'utf8').slice(-6000));
process.exitCode = status ?? 1;
