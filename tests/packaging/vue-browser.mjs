import assert from 'node:assert/strict';
import { existsSync, mkdirSync, readFileSync, realpathSync } from 'node:fs';
import { resolve } from 'node:path';
import { createServer } from 'vite';
import { chromium } from 'playwright';
import { projectRoot } from '../../scripts/library-entries.mjs';

// Preset sem React: nem o arquivo nem seus chunks podem importar react.
const lib = resolve(projectRoot, 'lib');
const primevueSource = readFileSync(resolve(lib, 'primevue.js'), 'utf8');
assert.ok(!/from\s*["']react/.test(primevueSource), 'lib/primevue.js não pode importar React.');
assert.deepEqual(
  [...primevueSource.matchAll(/from\s*["']([^"']+)["']/g)].map((m) => m[1]).sort(),
  ['@primeuix/themes', '@primeuix/themes/aura'],
  'lib/primevue.js só pode depender de @primeuix/themes.',
);

const root = resolve(projectRoot, 'examples/vue-consumer');
const installed = resolve(root, 'node_modules/@eduarda.camilo/design-system');
assert.ok(existsSync(resolve(installed, 'package.json')), 'Rode npm run consumer:install:vue antes.');
assert.equal(realpathSync(installed), installed, 'O pacote deve vir do .tgz, sem link para os fontes.');

const artifacts = resolve(projectRoot, 'artifacts');
mkdirSync(artifacts, { recursive: true });
const server = await createServer({
  root,
  configFile: resolve(root, 'vite.config.ts'),
  server: { host: '127.0.0.1', port: 4176, strictPort: true },
});
let browser;
try {
  await server.listen();
  const executablePath =
    process.env.CHROME_PATH ??
    ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome'].find(existsSync);
  browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });
  const page = await browser.newPage({ viewport: { width: 1280, height: 1100 } });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
  page.on('requestfailed', (request) => errors.push(`${request.url()}: ${request.failure()?.errorText}`));
  await page.goto('http://127.0.0.1:4176/', { waitUntil: 'networkidle' });
  await page.getByRole('heading', { name: 'DS no Vue + PrimeVue' }).waitFor();
  await page.evaluate(() => document.fonts.ready);

  const css = (selector, property) =>
    page
      .locator(selector)
      .first()
      .evaluate((el, p) => getComputedStyle(el)[p], property);
  const primary = '#btn-primary';

  // Tema padrão: botão primário = Background-Primary-700 (#BF340F), raio Corner-XS 12px, Open Sans.
  assert.equal(await css(primary, 'backgroundColor'), 'rgb(191, 52, 15)');
  assert.equal(await css(primary, 'borderRadius'), '12px');
  assert.match(await css(primary, 'fontFamily'), /Open Sans/);
  assert.equal(await css(primary, 'color'), 'rgb(255, 255, 255)');
  // Ícone: Material Symbols via classe `ms ms-save` (ligadura) e fonte carregada.
  const icon = await page.locator('#btn-primary .ms-save').first();
  assert.match(await icon.evaluate((el) => getComputedStyle(el).fontFamily), /Material Symbols Rounded/);
  assert.equal(await icon.evaluate((el) => getComputedStyle(el, '::before').content), '"save"');
  assert.equal(await page.evaluate(() => document.fonts.check("24px 'Material Symbols Rounded'")), true);
  await page.screenshot({ path: resolve(artifacts, 'vue-consumer-light.png'), fullPage: true });

  // Variante Habilita: primária azul (#123F7E = Background-Primary-700 do tema Habilita).
  await page.locator('#toggle-variant').click();
  await page.waitForFunction(
    (selector) => getComputedStyle(document.querySelector(selector)).backgroundColor === 'rgb(18, 63, 126)',
    primary,
  );
  await page.screenshot({ path: resolve(artifacts, 'vue-consumer-habilita.png'), fullPage: true });

  // Escuro + padrão: diálogo com fundo Background-Neutral-50 do escuro (#22272A) e raio 16px.
  await page.locator('#toggle-variant').click();
  await page.locator('#toggle-mode').click();
  await page.locator('#open-dialog').click();
  const dialog = page.getByRole('dialog', { name: 'Exemplo de diálogo' });
  await dialog.waitFor();
  assert.equal(await dialog.evaluate((el) => getComputedStyle(el).backgroundColor), 'rgb(34, 39, 42)');
  assert.equal(await dialog.evaluate((el) => getComputedStyle(el).borderRadius), '16px');
  await page.screenshot({ path: resolve(artifacts, 'vue-consumer-dark-dialog.png'), fullPage: true });
  await page.keyboard.press('Escape');

  // Toast e ConfirmDialog.
  await page.locator('#toast-info').click();
  await page.getByText('Título da notificação').waitFor();
  await page.locator('#open-confirm').click();
  await page.getByRole('alertdialog').waitFor();
  assert.deepEqual(errors, [], `Erros no navegador:\n${errors.join('\n')}`);
  console.log('Vue + PrimeVue: build, estilos, variante Habilita, escuro, ícones e overlays verificados.');
} finally {
  await browser?.close();
  await server.close();
}
