/**
 * Limpeza da pasta (itens obsoletos após a migração para React). Por padrão só LISTA (dry-run).
 *   node scripts/limpeza.mjs          # mostra o que seria removido
 *   node scripts/limpeza.mjs --apply  # remove de fato
 * Nada fora desta lista é tocado.
 */
import { existsSync, readdirSync, rmSync, statSync } from 'node:fs';
import { join } from 'node:path';

const apply = process.argv.includes('--apply');
const isEmpty = (f) => existsSync(f) && statSync(f).size === 0;

const alvos = [
  // gerados / locais
  'temp-colors-data.json', '.maestri', 'test-results', 'playwright-report',
  // config antiga (substituída por playwright.config.ts) e config duplicada do Style Dictionary (build-tokens.js é o que roda)
  'playwright.config.cjs', 'style-dictionary.config.js',
  // testes antigos: rodavam sobre as páginas HTML e comparavam com snapshots do próprio código
  'tests/alertbox-integration.spec.cjs', 'tests/button-bindings.spec.cjs', 'tests/button-ia-light-states.spec.cjs',
  'tests/button-theme-values.spec.cjs', 'tests/button.spec.cjs', 'tests/button.spec.cjs-snapshots',
  'tests/checkbox-values.spec.cjs', 'tests/propagation-real.spec.cjs', 'tests/scrollbars.spec.cjs',
  'tests/tags-values.spec.cjs', 'tests/theme-values.spec.cjs', 'tests/verifier-behavior.spec.cjs', 'tests/visual-comparison.spec.cjs',
  // ícones gerados por script (agora vêm de @mui/icons-material) e demos HTML dos 6 componentes base (substituídos pelo playground React)
  'scripts/build-button-icons.cjs', 'components/Button/Button.icons.css', 'components/Button/assets',
  'components/Checkbox/Checkbox.icons.css', 'components/Checkbox/assets',
  'components/Button/Button.html', 'components/Checkbox/Checkbox.html', 'components/Tags/Tags.html',
  'components/ScrollBars/ScrollBars.html', 'components/Avatar/Avatar.html',
  // script antigo de comparação (usava as páginas HTML e Google Fonts); substituído por tests/figma-visual.spec.ts
  'scripts/figma-compare-button.cjs',
  // OBS: components/"Number Button" (com espaço, tem conteúdo) e components/NumberButton (vazia) são duplicatas;
  // decida qual manter ao portar o NumberButton — o script não mexe nelas.
  // harness gerado pelo script antigo de comparação
  'docs/button/harness.html', 'docs/action-icon/harness.html',
];

// pastas de componentes totalmente vazias (arquivos .css/.html com 0 bytes): serão recriadas ao portar cada componente
const vazias = readdirSync('components').filter((d) => {
  const dir = join('components', d);
  if (!statSync(dir).isDirectory()) return false;
  const files = readdirSync(dir);
  return files.length > 0 && files.every((f) => isEmpty(join(dir, f)));
});
console.log(`${vazias.length} pastas de componentes vazias (0 bytes) — NÃO removidas por padrão; use --incluir-vazias:\n  ${vazias.join(', ')}\n`);

const lista = [...alvos, ...(process.argv.includes('--incluir-vazias') ? vazias.map((d) => join('components', d)) : [])];
for (const a of lista) {
  if (!existsSync(a)) continue;
  console.log(`${apply ? 'removendo' : 'removeria'}: ${a}`);
  if (apply) rmSync(a, { recursive: true, force: true });
}
if (!apply) console.log('\n(dry-run) rode com --apply para remover.');
