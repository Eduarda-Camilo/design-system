/**
 * sync:check — garante que dist/ (CSS/SCSS/JSON/JS gerados) corresponde EXATAMENTE ao que
 * variables/ (export das variáveis do Figma) produz hoje. Falha (exit 1) se houver divergência.
 *
 * Observação: isto compara código × export salvo em variables/. Para confirmar que variables/ ainda
 * reflete o Figma, reexporte as variáveis do arquivo (Figma > Variables > Export) e rode `npm run build:tokens`;
 * depois `git diff` mostra o que mudou no Figma.
 */
import { mkdtempSync, readdirSync, readFileSync, statSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import { spawnSync } from 'node:child_process';

const tmp = mkdtempSync(join(tmpdir(), 'ds-sync-'));
const out = tmp + '/';
const run = spawnSync(process.execPath, ['build-tokens.js'], { env: { ...process.env, DS_OUT: out }, stdio: 'pipe', encoding: 'utf8' });
if (run.status !== 0) { console.error(run.stdout, run.stderr); process.exit(1); }

const walk = (dir) => readdirSync(dir).flatMap((n) => { const p = join(dir, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
const norm = (s) => s.replace(/\r\n/g, '\n');
const fresh = walk(tmp).map((p) => relative(tmp, p)).sort();
const problems = [];
for (const rel of fresh) {
  let current;
  try { current = readFileSync(join('dist', rel), 'utf8'); } catch { problems.push(`faltando em dist/: ${rel}`); continue; }
  if (norm(current) !== norm(readFileSync(join(tmp, rel), 'utf8'))) problems.push(`desatualizado: dist/${rel}`);
}
rmSync(tmp, { recursive: true, force: true });
if (problems.length) {
  console.error('sync:check FALHOU — rode `npm run build:tokens`:\n  ' + problems.join('\n  '));
  process.exit(1);
}
console.log(`sync:check OK — ${fresh.length} arquivos de dist/ idênticos ao build de variables/.`);
