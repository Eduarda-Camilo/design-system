import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFileSync, existsSync, writeFileSync } from 'node:fs';
import { resolve, extname, sep } from 'node:path';
import { chromium } from 'playwright';
import { projectRoot } from './library-entries.mjs';

const root = resolve(projectRoot, 'artifacts/storybook');
const mime = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
};
const server = createServer((request, response) => {
  const pathname = decodeURIComponent(new URL(request.url ?? '/', 'http://127.0.0.1').pathname);
  const file = resolve(root, `.${pathname === '/' ? '/index.html' : pathname}`);
  if (!file.startsWith(`${root}${sep}`) || !existsSync(file)) {
    response.writeHead(404).end();
    return;
  }
  response.setHeader('Content-Type', mime[extname(file)] ?? 'application/octet-stream');
  response.end(readFileSync(file));
});
await new Promise((done) => server.listen(4177, '127.0.0.1', done));
let browser;
const failures = [];
try {
  const executablePath =
    process.env.CHROME_PATH ??
    ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome'].find(existsSync);
  browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });
  const page = await browser.newPage({ viewport: { width: 1280, height: 960 } });
  const index = JSON.parse(readFileSync(resolve(root, 'index.json'), 'utf8'));
  const filter = process.env.STORYBOOK_FILTER;
  const stories = Object.values(index.entries).filter(
    (entry) => entry.type === 'story' && (!filter || new RegExp(filter).test(entry.id)),
  );
  let errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  for (const [position, story] of stories.entries()) {
    errors = [];
    try {
      await page.goto(`http://127.0.0.1:4177/iframe.html?id=${encodeURIComponent(story.id)}&viewMode=story`, {
        waitUntil: 'domcontentloaded',
      });
      await page.waitForFunction(
        () =>
          document.querySelector('#storybook-root')?.childElementCount ||
          document.body.classList.contains('sb-show-errordisplay'),
        { timeout: 12_000 },
      );
      assert.equal(await page.locator('.sb-errordisplay').isVisible(), false);
      assert.deepEqual(errors, []);
    } catch (error) {
      failures.push({ id: story.id, error: String(error), pageErrors: errors });
      if (failures.length <= 3)
        await page.screenshot({
          path: resolve(projectRoot, `artifacts/storybook-failure-${failures.length}.png`),
        });
    }
    if ((position + 1) % 100 === 0)
      console.log(
        `Storybook: ${position + 1}/${stories.length} stories verificadas; ${failures.length} falhas.`,
      );
  }
  writeFileSync(
    resolve(
      projectRoot,
      filter ? 'artifacts/storybook-targeted-results.json' : 'artifacts/storybook-results.json',
    ),
    JSON.stringify({ total: stories.length, passed: stories.length - failures.length, failures }, null, 2),
  );
  console.log(
    `Storybook: ${stories.length - failures.length}/${stories.length} stories renderizaram sem erro de execução.`,
  );
  assert.deepEqual(failures, []);
} finally {
  await browser?.close();
  await new Promise((done) => server.close(done));
}
