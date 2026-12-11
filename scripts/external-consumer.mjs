import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync, readFileSync, existsSync, realpathSync, rmSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import { projectRoot } from './library-entries.mjs';

const root = resolve(process.argv[3] ?? '');
const original = resolve(projectRoot, '../..');
assert.ok(
  process.argv[3] && root !== original && !root.startsWith(original + sep),
  'O app deve ficar fora do projeto original.',
);
const version = JSON.parse(readFileSync(resolve(projectRoot, 'package.json'), 'utf8')).version;
const archive = resolve(projectRoot, `artifacts/eduarda.camilo-design-system-${version}.tgz`);
if (process.argv[2] === 'refresh') {
  const installed = resolve(root, 'node_modules/@eduarda.camilo/design-system');
  const externalRoot = realpathSync(root);
  assert.equal(realpathSync(installed), installed, 'Não remover symlinks ou caminhos redirecionados.');
  assert.ok(installed.startsWith(externalRoot + sep));
  assert.equal(relativePackage(installed), 'node_modules/@eduarda.camilo/design-system');
  rmSync(installed, { recursive: true });
  console.log(`Somente o pacote extraído em ${installed} foi removido para reinstalar o .tgz final.`);
  process.exit(0);
}
function relativePackage(file) {
  return file.slice(root.length + 1).replaceAll('\\', '/');
}
assert.ok(['setup', 'verify'].includes(process.argv[2]), 'Use setup, refresh ou verify.');
if (process.argv[2] === 'setup') {
  assert.ok(!existsSync(resolve(root, 'package.json')), 'Não sobrescrever um app já existente.');
  mkdirSync(root, { recursive: true });
  writeFileSync(
    resolve(root, 'package.json'),
    JSON.stringify(
      {
        name: 'dn-external-consumer',
        private: true,
        type: 'module',
        scripts: { build: 'vite build' },
        dependencies: {
          '@eduarda.camilo/design-system': `file:${archive.replaceAll('\\', '/')}`,
          react: '19.3.1',
          'react-dom': '19.3.1',
        },
        devDependencies: { vite: '8.4.2', '@vitejs/plugin-react': '6.3.1' },
      },
      null,
      2,
    ),
  );
  writeFileSync(
    resolve(root, 'index.html'),
    '<!doctype html><html lang="pt-BR"><head><meta charset="UTF-8"><title>Pacote DN externo</title></head><body><div id="root"></div><script type="module" src="/main.jsx"></script></body></html>',
  );
  writeFileSync(
    resolve(root, 'vite.config.mjs'),
    "import { defineConfig } from 'vite'; import react from '@vitejs/plugin-react'; export default defineConfig({plugins:[react()]});\n",
  );
  writeFileSync(
    resolve(root, 'main.jsx'),
    `import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Button, Modal, Card, Icon } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';
function App() {
  const [open, setOpen] = useState(false);
  return <main style={{padding:24}}><h1>Pacote DN externo</h1><div style={{display:'flex',alignItems:'center',gap:16}}><Button startIcon="save" onClick={()=>setOpen(true)}>Abrir modal</Button><Icon name="settings" size={24}/></div><Card title="Card instalado" description="Conteúdo do pacote instalado do .tgz." primaryAction={{label:'Salvar'}}/>{open && <Modal title="Modal instalado" description="Fontes e ícones sem configuração adicional." overlay onClose={()=>setOpen(false)}>Conteúdo do modal.</Modal>}</main>;
}
createRoot(document.getElementById('root')).render(<App/>);
`,
  );
  console.log(`App vazio preparado em ${root}`);
} else {
  const requireExternal = createRequire(resolve(root, 'package.json'));
  const resolutions = Object.fromEntries(
    ['@eduarda.camilo/design-system', 'react', 'react-dom/client', 'vite'].map((name) => [
      name,
      requireExternal.resolve(name),
    ]),
  );
  for (const file of Object.values(resolutions))
    assert.ok(
      realpathSync(file).startsWith(resolve(root, 'node_modules') + sep),
      `Resolução externa independente: ${file}`,
    );
  const installed = resolve(root, 'node_modules/@eduarda.camilo/design-system');
  assert.equal(realpathSync(installed), installed, 'O .tgz deve ser extraído, sem symlink para o projeto.');
  const { createServer } = await import(pathToFileURL(resolutions.vite));
  const server = await createServer({
    root,
    configFile: resolve(root, 'vite.config.mjs'),
    server: { host: '127.0.0.1', port: 4180, strictPort: true },
  });
  let browser;
  try {
    await server.listen();
    const executablePath =
      process.env.CHROME_PATH ??
      ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome'].find(existsSync);
    browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });
    const page = await browser.newPage({ viewport: { width: 1100, height: 900 } });
    const errors = [];
    const requests = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('request', (request) => requests.push(request.url()));
    await page.goto('http://127.0.0.1:4180', { waitUntil: 'networkidle' });
    await page.getByRole('heading', { name: 'Card instalado' }).waitFor();
    await page.evaluate(() => document.fonts.ready);
    const fonts = await page.evaluate(() =>
      [...document.fonts]
        .filter((font) => font.status === 'loaded')
        .map((font) => ({ family: font.family, weight: font.weight })),
    );
    assert.ok(fonts.some((font) => font.family.includes('Open Sans')));
    assert.ok(fonts.some((font) => font.family.includes('Material Symbols Rounded')));
    assert.match(
      await page
        .getByRole('button', { name: 'Abrir modal' })
        .evaluate((element) => getComputedStyle(element).fontFamily),
      /Open Sans/,
    );
    const glyphWidth = await page
      .locator('[data-icon="settings"] .ms-glyph')
      .evaluate((element) => element.getBoundingClientRect().width);
    assert.ok(glyphWidth > 0 && glyphWidth <= 32, `Ligadura do ícone: ${glyphWidth}px`);
    const inlineProbeWidth = await page.locator('[data-icon="settings"]').evaluate((element) => {
      const clone = element.cloneNode(true);
      document.querySelector('main').appendChild(clone);
      const width = clone.querySelector('.ms-glyph').getBoundingClientRect().width;
      clone.remove();
      return width;
    });
    await page.getByRole('button', { name: 'Abrir modal' }).click();
    await page.getByRole('dialog', { name: 'Modal instalado' }).waitFor();
    const textFonts = await page.evaluate(() =>
      Object.fromEntries(
        ['.btn', '.card__title', '.card__description', '.modal__title', '.modal__description'].map(
          (selector) => [selector, getComputedStyle(document.querySelector(selector)).fontFamily],
        ),
      ),
    );
    for (const family of Object.values(textFonts)) assert.match(family, /Open Sans/);
    const libraryMatchesBuild = [
      'lib/index.js',
      'lib/index.cjs',
      'lib/styles.css',
      'lib/button.js',
      'lib/modal.js',
      'lib/card.js',
      'lib/icon.js',
    ].every((file) =>
      readFileSync(resolve(installed, file)).equals(readFileSync(resolve(projectRoot, file))),
    );
    assert.ok(libraryMatchesBuild, 'O consumidor deve usar o mesmo build final da biblioteca.');
    await page.screenshot({ path: resolve(projectRoot, 'artifacts/external-consumer.png'), fullPage: true });
    await page.keyboard.press('Escape');
    assert.equal(await page.getByRole('dialog').count(), 0);
    assert.deepEqual(errors, []);
    assert.ok(requests.every((url) => url.startsWith('http://127.0.0.1:4180') || url.startsWith('data:')));
    const source = readFileSync(resolve(root, 'main.jsx'), 'utf8');
    assert.equal([...source.matchAll(/import ['"][^'"]+\.css['"]/g)].length, 1);
    writeFileSync(
      resolve(projectRoot, 'artifacts/external-consumer-result.json'),
      JSON.stringify(
        {
          root,
          installed,
          resolutions,
          fonts,
          textFonts,
          libraryMatchesBuild,
          glyphWidth,
          inlineProbeWidth,
          standaloneIconNeedsReview: inlineProbeWidth > 32,
          components: ['Button', 'Modal', 'Card', 'Icon'],
          stylesheetImports: 1,
          externalRequests: [],
          errors,
        },
        null,
        2,
      ),
    );
    console.log(
      `App externo: Button/Modal/Card/Icon, um CSS e fontes locais conferidos; Icon inline ${inlineProbeWidth > 32 ? 'com limitação de layout registrada' : 'aprovado'}.`,
    );
  } finally {
    await browser?.close();
    await server.close();
  }
}
