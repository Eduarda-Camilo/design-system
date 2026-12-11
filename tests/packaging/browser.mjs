import assert from 'node:assert/strict';
import { existsSync, mkdirSync, writeFileSync, realpathSync } from 'node:fs';
import { resolve } from 'node:path';
import { createServer } from 'vite';
import { chromium } from 'playwright';
import { projectRoot } from '../../scripts/library-entries.mjs';

const root = resolve(projectRoot, 'examples/consumer');
const installed = resolve(root, 'node_modules/@eduarda.camilo/design-system');
assert.ok(existsSync(resolve(installed, 'package.json')), 'Instale o .tgz no app consumidor primeiro.');
assert.equal(
  realpathSync(installed),
  installed,
  'O pacote deve ser extraído do .tgz, sem link para os fontes.',
);
const server = await createServer({
  root,
  configFile: resolve(root, 'vite.config.ts'),
  server: { host: '127.0.0.1', port: 4175, strictPort: true },
});
let browser;
try {
  await server.listen();
  const executablePath =
    process.env.CHROME_PATH ??
    ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome'].find(existsSync);
  browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });
  const page = await browser.newPage({ viewport: { width: 1280, height: 960 } });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('requestfailed', (request) => errors.push(`${request.url()}: ${request.failure()?.errorText}`));
  for (const entry of [
    { path: '/', label: 'consumer' },
    { path: '/partial.html', label: 'consumer-partial' },
  ]) {
    errors.length = 0;
    await page.goto(`http://127.0.0.1:4175${entry.path}`, { waitUntil: 'networkidle' });
    await page.getByRole('heading', { name: 'Consumo do pacote DN' }).waitFor();
    await page.getByRole('button', { name: 'Salvar', exact: true }).click();
    assert.equal(await page.locator('#consumer-saves').textContent(), 'Salvamentos: 1');
    await page.getByRole('button', { name: 'Abrir modal' }).click();
    await page.getByRole('dialog', { name: 'Exemplo instalado' }).waitFor();
    await page.keyboard.press('Escape');
    assert.equal(await page.getByRole('dialog').count(), 0);
    assert.equal(
      await page
        .getByRole('button', { name: 'Abrir modal' })
        .evaluate((element) => element === document.activeElement),
      true,
    );
    const editor = page.locator('[contenteditable="true"]');
    await editor.fill('Conteúdo editado no consumidor.');
    assert.equal(await editor.textContent(), 'Conteúdo editado no consumidor.');
    const fonts = await page.evaluate(async () => {
      await document.fonts.load('400 16px "Open Sans"');
      await document.fonts.load('300 24px "Material Symbols Rounded"');
      await document.fonts.ready;
      return [...document.fonts]
        .filter((font) => font.status === 'loaded')
        .map((font) => ({ family: font.family, weight: font.weight }));
    });
    assert.ok(fonts.some((font) => font.family.includes('Open Sans')));
    assert.ok(fonts.some((font) => font.family.includes('Material Symbols Rounded')));
    mkdirSync(resolve(projectRoot, 'artifacts'), { recursive: true });
    await page.screenshot({
      path: resolve(projectRoot, `artifacts/${entry.label}-light.png`),
      fullPage: true,
    });
    const light = await page.locator('.consumer-page').evaluate((element) => getComputedStyle(element).color);
    await page.getByRole('button', { name: 'Alternar tema' }).click();
    assert.equal(await page.locator('.consumer-page').getAttribute('data-theme'), 'dark');
    const dark = await page.locator('.consumer-page').evaluate((element) => getComputedStyle(element).color);
    assert.notEqual(light, dark);
    await page.screenshot({
      path: resolve(projectRoot, `artifacts/${entry.label}-dark.png`),
      fullPage: true,
    });
    assert.deepEqual(errors, []);
    writeFileSync(
      resolve(projectRoot, `artifacts/${entry.label}-result.json`),
      JSON.stringify(
        {
          installedFromTarball: true,
          fonts,
          themes: { light, dark },
          button: 'passed',
          modalEscapeAndFocus: 'passed',
          editor: 'passed',
          errors,
        },
        null,
        2,
      ),
    );
    console.log(`${entry.label}: pacote instalado, Button/Modal/RichTextEditor, temas e fontes aprovados.`);
  }
} finally {
  await browser?.close();
  await server.close();
}
