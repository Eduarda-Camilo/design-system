/**
 * Gera, a partir de dist/ (que já vem de variables/ via build-tokens.js), a fonte consumida pelas
 * entradas públicas do pacote:
 *
 *   dist/css/tokens.css          -> "@eduarda.camilo/design-system/tokens" (todas as variáveis CSS num arquivo)
 *   dist/json/tokens.json        -> "@eduarda.camilo/design-system/tokens/json/tokens.json"
 *   src/primevue/tokens.generated.ts -> usado pelo preset de "@eduarda.camilo/design-system/primevue"
 *
 * Nada aqui define valores: tudo é lido de dist/css/*.css e themes/tema-habilita.css.
 * Rode `npm run build:tokens` (que chama este script) depois de reexportar variables/.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { projectRoot } from './library-entries.mjs';

const OUT = process.env.DS_OUT ?? resolve(projectRoot, 'dist') + '/';
const GENERATED_TS = process.env.DS_TS_OUT ?? resolve(projectRoot, 'src/primevue/tokens.generated.ts');
const read = (file) => readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
const css = (name) => read(resolve(OUT, 'css', name));

/** `--Nome: valor;` -> { Nome: valor } (mantém a ordem do arquivo). */
function declarations(source) {
  const map = {};
  for (const [, name, value] of source.matchAll(/^\s*--([^:\s]+):\s*([^;]+);/gm)) map[name] = value.trim();
  return map;
}

/** Declarações por bloco `seletor { ... }`, ignorando comentários. */
function blocks(source) {
  const clean = source.replace(/\/\*[\s\S]*?\*\//g, '');
  const result = [];
  for (const [, selector, body] of clean.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    result.push({ selector: selector.trim().replace(/\s+/g, ' '), vars: declarations(body) });
  }
  return result;
}

const primitives = declarations(css('primitives.css'));
const light = declarations(css('tokens-light.css'));
const dark = declarations(css('tokens-dark.css'));
const size = declarations(css('size.css'));
const typography = declarations(css('typography.css'));

// ---- Paletas de cor: Color-Primitives-<Família>-<passo> ----
const FAMILIES = ['Primary', 'Secondary', 'Sucess', 'Warning', 'Danger', 'Info', 'Neutral'];
const palettes = {};
for (const [name, value] of Object.entries(primitives)) {
  const m = name.match(/^Color-Primitives-([^-]+)-(\d+)$/);
  if (m && FAMILIES.includes(m[1])) (palettes[m[1]] ??= {})[m[2]] = value;
}
const byStep = (palette) =>
  Object.fromEntries(Object.entries(palette).sort(([a], [b]) => Number(a) - Number(b)));
for (const family of Object.keys(palettes)) palettes[family] = byStep(palettes[family]);

// ---- Tema Habilita (themes/tema-habilita.css) ----
const habilitaBlocks = blocks(read(resolve(projectRoot, 'themes/tema-habilita.css')));
const find = (pred) => habilitaBlocks.find(pred)?.vars ?? {};
const habilitaRoot = find((b) => b.selector === ':root');
const habilitaLight = find(
  (b) => b.selector.startsWith(':root, [data-theme=') && b.selector.includes('light'),
);
const habilitaDark = find(
  (b) => b.selector.includes("[data-theme='dark']") || b.selector.includes('[data-theme="dark"]'),
);
const habilitaPalettes = {};
for (const [name, value] of Object.entries(habilitaRoot)) {
  const m = name.match(/^Color-Primitives-([^-]+)-(\d+)$/);
  if (m) (habilitaPalettes[m[1]] ??= {})[m[2]] = value;
}
for (const family of Object.keys(habilitaPalettes))
  habilitaPalettes[family] = byStep(habilitaPalettes[family]);
const habilitaOverlays = Object.fromEntries(
  Object.entries(habilitaRoot).filter(([n]) => n.startsWith('Overlay-')),
);

const tokens = {
  primitives: palettes,
  light,
  dark,
  size,
  typography,
  habilita: {
    primitives: habilitaPalettes,
    overlays: habilitaOverlays,
    light: habilitaLight,
    dark: habilitaDark,
  },
};

// ---- dist/css/tokens.css ----
const header =
  '/**\n * Do not edit directly, this file was auto-generated (scripts/build-token-entries.mjs).\n * Reúne primitivas, tema claro/escuro, tamanhos e tipografia.\n */\n';
const strip = (source) => source.replace(/^\/\*\*[\s\S]*?\*\/\n\n?/, '').trim();
const bundle =
  header +
  '\n' +
  ['primitives.css', 'size.css', 'typography.css', 'tokens-light.css', 'tokens-dark.css']
    .map((n) => strip(css(n)))
    .join('\n\n') +
  '\n';
mkdirSync(resolve(OUT, 'css'), { recursive: true });
mkdirSync(resolve(OUT, 'json'), { recursive: true });
writeFileSync(resolve(OUT, 'css/tokens.css'), bundle);

// ---- dist/json/tokens.json (nomes sem o prefixo "--") ----
const json = {
  $description: 'Tokens do Design System. Chaves = nome da variável CSS sem o prefixo "--".',
  primitives,
  light,
  dark,
  size,
  typography,
  habilita: { primitives: habilitaRoot, light: habilitaLight, dark: habilitaDark },
};
writeFileSync(resolve(OUT, 'json/tokens.json'), JSON.stringify(json, null, 2) + '\n');

// ---- src/primevue/tokens.generated.ts ----
const ts =
  '// Gerado por scripts/build-token-entries.mjs a partir de variables/ e themes/tema-habilita.css. Não edite.\n' +
  `export const tokens = ${JSON.stringify(tokens, null, 2)} as const;\n\nexport type DsTokens = typeof tokens;\n`;
mkdirSync(resolve(GENERATED_TS, '..'), { recursive: true });
writeFileSync(GENERATED_TS, ts);

console.log(
  `Entradas de tokens: ${Object.keys(light).length} semânticos, ${Object.keys(palettes).length} paletas, tokens.css, tokens.json e src/primevue/tokens.generated.ts`,
);
