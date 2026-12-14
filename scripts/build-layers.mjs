import { cpSync, mkdirSync, copyFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { projectRoot } from './library-entries.mjs';

// Reutiliza o build canônico, sem recalcular os tokens.
for (const format of ['css', 'json', 'scss']) {
  cpSync(resolve(projectRoot, 'dist', format), resolve(projectRoot, 'packages/tokens/dist', format), {
    recursive: true,
  });
}
const cssDist = resolve(projectRoot, 'packages/ds-css/dist');
mkdirSync(cssDist, { recursive: true });
copyFileSync(resolve(projectRoot, 'lib/styles.css'), resolve(cssDist, 'styles.css'));
copyFileSync(resolve(projectRoot, 'lib/base.css'), resolve(cssDist, 'base.css'));
cpSync(resolve(projectRoot, 'lib/styles'), resolve(cssDist, 'styles'), { recursive: true });
// Temas opcionais: importados depois do CSS do pacote, sem alterar o tema padrão.
for (const dest of [resolve(projectRoot, 'lib/themes'), resolve(cssDist, 'themes')]) {
  mkdirSync(dest, { recursive: true });
  cpSync(resolve(projectRoot, 'themes'), dest, { recursive: true });
}
console.log(
  'Camadas @eduarda.camilo/design-tokens e @eduarda.camilo/design-system-css preparadas sem React em runtime.',
);
