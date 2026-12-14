/**
 * Holographic Gradients para apps PrimeVue: o mesmo CSS do componente do DS (components/HolographicGradients),
 * trocando só as cores pelas variáveis do preset (--p-ds-holo-*), que o preset define por variante e por modo:
 *   padrão  -> Secondary Overlay 300 (e 100 na versão "soft")
 *   Habilita -> Overlay Info 300 (e 100 na "soft")
 * Saída: dist/css/primevue-holographic.css -> "@eduarda.camilo/design-system/primevue/holographic.css"
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { projectRoot } from './library-entries.mjs';

const OUT = process.env.DS_OUT ?? resolve(projectRoot, 'dist') + '/';
let css = readFileSync(
  resolve(projectRoot, 'components/HolographicGradients/HolographicGradients.css'),
  'utf8',
).replace(/\r\n/g, '\n');
const swap = (from, to) => {
  if (!css.includes(from)) throw new Error(`HolographicGradients.css mudou: não achei ${from}`);
  css = css.split(from).join(to);
};
swap('var(--Background-Secondary-Overlay-Secondary-Overlay-300)', 'var(--p-ds-holo-fill-sec)');
swap('var(--Background-Primary-Overlay-Primary-Overlay-300)', 'var(--p-ds-holo-fill-pri)');
swap('var(--Background-Secondary-Overlay-Secondary-Overlay-100)', 'var(--p-ds-holo-fill-sec-soft)');
swap('var(--Background-Primary-Overlay-Primary-Overlay-100)', 'var(--p-ds-holo-fill-pri-soft)');
swap('var(--Background-Neutral-Neutral-50)', 'var(--p-content-background)');
if (/var\(--(Background|Text|Stroke|Icon|Overlay|Color)-/.test(css))
  throw new Error('Sobrou token do DS no CSS do Holographic Gradients.');
mkdirSync(resolve(OUT, 'css'), { recursive: true });
writeFileSync(
  resolve(OUT, 'css/primevue-holographic.css'),
  `/**\n * Do not edit directly (scripts/build-primevue-effects.mjs). Cores vêm do preset PrimeVue do DS (--p-ds-holo-*).\n */\n${css}`,
);
console.log('Holographic Gradients para PrimeVue gerado.');
