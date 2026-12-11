import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createServer } from 'vite';
import { chromium } from 'playwright';
import { PNG } from 'pngjs';
import { projectRoot } from './library-entries.mjs';
const phase = process.argv[2];
assert.ok(/^[a-z-]+$/.test(phase ?? ''));
const folder = resolve(projectRoot, 'artifacts/invariants', phase);
mkdirSync(folder, { recursive: true });
const server = await createServer({
  root: resolve(projectRoot, 'playground'),
  cacheDir: resolve(projectRoot, 'node_modules/.vite-invariants'),
  configFile: resolve(projectRoot, 'vite.config.ts'),
  server: { host: '127.0.0.1', port: 4181, strictPort: true },
});
let browser;
const results = [];
try {
  await server.listen();
  const executablePath =
    process.env.CHROME_PATH ??
    ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome'].find(existsSync);
  browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });
  const page = await browser.newPage({ viewport: { width: 1100, height: 900 } });
  page.on('pageerror', (error) => console.error(`Invariant page error: ${error.message}`));
  for (const theme of ['light', 'dark'])
    for (const component of [
      'Modal',
      'Select',
      'Tabs',
      'Calendar',
      'DatePicker',
      'TimePicker',
      'Pagination',
      'Collapse',
      'Snackbar',
    ]) {
      await page.goto(`http://127.0.0.1:4181/a11y.html?component=${component}&theme=${theme}`, {
        waitUntil: 'networkidle',
      });
      await page.evaluate(() => document.fonts.ready);
      if (component === 'Modal') await page.getByRole('button', { name: 'Abrir modal' }).click();
      await page.evaluate(
        () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
      );
      const options = { animations: 'disabled', caret: 'hide' };
      const buffer =
        component === 'Modal' && phase.includes('cleanup')
          ? await page.screenshot(options)
          : await page.locator('#fixture').screenshot(options);
      const png = PNG.sync.read(buffer);
      writeFileSync(resolve(folder, `${component}-${theme}.png`), buffer);
      results.push({
        component,
        theme,
        width: png.width,
        height: png.height,
        pixels: createHash('sha256').update(png.data).digest('hex'),
      });
    }
  writeFileSync(resolve(folder, 'results.json'), JSON.stringify(results, null, 2));
  if (process.argv[3]) {
    const before = JSON.parse(
      readFileSync(resolve(projectRoot, 'artifacts/invariants', process.argv[3], 'results.json'), 'utf8'),
    );
    const differences = results.filter(
      (item, index) => JSON.stringify(item) !== JSON.stringify(before[index]),
    );
    writeFileSync(
      resolve(folder, 'comparison.json'),
      JSON.stringify({ cases: results.length, differences }, null, 2),
    );
    assert.deepEqual(differences, []);
  }
  console.log(
    `${phase}: ${results.length} capturas; ${process.argv[3] ? 'sem diferenças de pixels ou dimensões' : 'referência salva'}.`,
  );
} finally {
  await browser?.close();
  await server.close();
}
