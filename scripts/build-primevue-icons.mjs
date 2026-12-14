/**
 * Gera o CSS de ícones para apps PrimeVue a partir de src/primevue/icon-map.json (PrimeIcons -> Material Symbols):
 *   dist/css/primevue-icons.css         -> "@eduarda.camilo/design-system/primevue/icons.css"
 *       classe base `.ms` (ligadura de texto) e atalhos `.ms-<nome-em-kebab>` para usar em props `icon="ms ms-check"`.
 *   dist/css/primevue-icons-compat.css  -> "@eduarda.camilo/design-system/primevue/icons-compat.css"
 *       faz `pi pi-check` (e demais classes do mapa) renderizarem Material Symbols sem mudar o código do app.
 * A fonte (Material Symbols Rounded) é carregada pelo app: `@material-symbols/font-300/rounded.css`.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { projectRoot } from './library-entries.mjs';

const OUT = process.env.DS_OUT ?? resolve(projectRoot, 'dist') + '/';
const map = JSON.parse(readFileSync(resolve(projectRoot, 'src/primevue/icon-map.json'), 'utf8'));
const header =
  '/**\n * Do not edit directly, this file was auto-generated (scripts/build-primevue-icons.mjs).\n */\n';
const kebab = (name) => name.replace(/_/g, '-');

const base = (selector) => `${selector} {
  font-family: 'Material Symbols Rounded', sans-serif;
  font-weight: 300;
  font-style: normal;
  font-size: var(--ds-icon-size, 1.5em);
  line-height: 1;
  letter-spacing: normal;
  text-transform: none;
  display: inline-block;
  white-space: nowrap;
  word-wrap: normal;
  direction: ltr;
  font-feature-settings: 'liga';
  font-variation-settings: 'FILL' 0, 'GRAD' 0;
  font-optical-sizing: auto;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
  user-select: none;
  vertical-align: middle;
}
`;

const symbols = [...new Set(Object.values(map))].sort();
const icons =
  header +
  base('.ms') +
  '\n' +
  symbols.map((name) => `.ms-${kebab(name)}::before { content: '${name}'; }`).join('\n') +
  '\n';

const entries = Object.entries(map).sort(([a], [b]) => a.localeCompare(b));
const compat =
  header +
  base('.pi') +
  "\n.pi-spin { animation: ds-pi-spin 1s linear infinite; }\n@keyframes ds-pi-spin { to { transform: rotate(360deg); } }\n.pi-fill { font-variation-settings: 'FILL' 1, 'GRAD' 0; }\n\n" +
  entries.map(([pi, name]) => `.${pi}::before { content: '${name}'; }`).join('\n') +
  '\n';

mkdirSync(resolve(OUT, 'css'), { recursive: true });
writeFileSync(resolve(OUT, 'css/primevue-icons.css'), icons);
writeFileSync(resolve(OUT, 'css/primevue-icons-compat.css'), compat);
console.log(
  `Ícones PrimeVue: ${entries.length} PrimeIcons mapeados para ${symbols.length} Material Symbols.`,
);
