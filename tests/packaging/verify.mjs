// Nome sem .test/.spec para não entrar na descoberta da suíte Playwright.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { libraryEntries, projectRoot } from '../../scripts/library-entries.mjs';

const require = createRequire(import.meta.url);
const pkg = JSON.parse(readFileSync(resolve(projectRoot, 'package.json'), 'utf8'));

test('cada entrada pública resolve ESM, CommonJS e tipos', async () => {
  for (const name of Object.keys(libraryEntries)) {
    const specifier = name === 'index' ? pkg.name : `${pkg.name}/${name}`;
    const entry = pkg.exports[name === 'index' ? '.' : `./${name}`];
    assert.ok(existsSync(resolve(projectRoot, entry.import.types)), `${specifier}: tipos ESM`);
    assert.ok(existsSync(resolve(projectRoot, entry.require.types)), `${specifier}: tipos CJS`);
    const esm = await import(specifier);
    const cjs = require(specifier);
    assert.deepEqual(Object.keys(esm).sort(), Object.keys(cjs).sort(), specifier);
  }
});

test('Button, Modal e RichTextEditor renderizam a partir do pacote', async () => {
  const { Button, Modal, RichTextEditor } = await import(pkg.name);
  assert.match(
    renderToStaticMarkup(createElement(Button, { startIcon: 'save' }, 'Salvar')),
    /data-icon="save"/,
  );
  assert.match(renderToStaticMarkup(createElement(Modal, { title: 'Exemplo' })), /role="dialog"/);
  assert.match(renderToStaticMarkup(createElement(RichTextEditor)), /contentEditable="true"/i);
});

test('o CSS único contém componentes, dois temas e fontes locais', () => {
  const css = readFileSync(resolve(projectRoot, pkg.exports['./styles.css']), 'utf8');
  for (const selector of ['.btn', '.modal', '.rte', 'data-theme'])
    assert.ok(css.includes(selector), selector);
  for (const font of ['Open Sans', 'Material Symbols Rounded']) assert.ok(css.includes(font), font);
  assert.match(css, /data:(?:font|application)\/[^;]+;base64,/);
  assert.doesNotMatch(css, /@import\s|https:\/\/fonts\./);
});

test('as camadas independentes preservam os artefatos canônicos', () => {
  for (const format of ['css', 'json', 'scss']) {
    const source = resolve(projectRoot, 'dist', format);
    for (const file of readdirSync(source)) {
      assert.deepEqual(
        readFileSync(resolve(projectRoot, 'packages/tokens/dist', format, file)),
        readFileSync(resolve(source, file)),
        `tokens/${format}/${file}`,
      );
    }
  }
  assert.deepEqual(
    readFileSync(resolve(projectRoot, 'packages/ds-css/dist/styles.css')),
    readFileSync(resolve(projectRoot, 'lib/styles.css')),
  );
  for (const layer of ['tokens', 'ds-css']) {
    const manifest = JSON.parse(
      readFileSync(resolve(projectRoot, 'packages', layer, 'package.json'), 'utf8'),
    );
    assert.equal(manifest.dependencies, undefined);
    assert.equal(manifest.peerDependencies, undefined);
  }
});

test('CSS por componente inclui dependências e mantém a base compartilhada', () => {
  const button = readFileSync(resolve(projectRoot, 'lib/styles/button.css'), 'utf8');
  assert.doesNotMatch(button, /@import\s/);
  assert.ok(button.includes('.btn'));
  assert.ok(button.includes('.ms-glyph'));
  assert.ok(!button.includes('.rte__toolbar'));
  const editor = readFileSync(resolve(projectRoot, 'lib/styles/rich-text-editor.css'), 'utf8');
  for (const selector of ['.rte', '.btn', '.number-button', '.table-options'])
    assert.ok(editor.includes(selector), selector);
  const base = readFileSync(resolve(projectRoot, 'lib/base.css'), 'utf8');
  assert.ok(base.includes('Material Symbols Rounded') && base.includes('Open Sans'));
  assert.doesNotMatch(base, /@import\s|url\(["']?\.{1,2}\//);
});

test('tema opcional tema-habilita.css é publicado nos dois pacotes sem alterar o tema padrão', () => {
  const dsCss = JSON.parse(readFileSync(resolve(projectRoot, 'packages/ds-css/package.json'), 'utf8'));
  for (const [exportPath, manifest, root] of [
    [pkg.exports['./tema-habilita.css'], pkg, projectRoot],
    [dsCss.exports['./tema-habilita.css'], dsCss, resolve(projectRoot, 'packages/ds-css')],
  ]) {
    assert.ok(exportPath, `${manifest.name}: export ./tema-habilita.css`);
    const theme = readFileSync(resolve(root, exportPath), 'utf8');
    assert.match(theme, /--Color-Primitives-Primary-500: #007AC8/);
    assert.match(theme, /--holo-fill-sec: var\(--Overlay-Info-300\)/);
  }
  const base = readFileSync(resolve(projectRoot, 'lib/styles.css'), 'utf8');
  assert.doesNotMatch(base, /#007AC8/i, 'o CSS padrão não pode conter o azul do tema opcional');
});
