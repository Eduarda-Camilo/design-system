// Paridade visual DS React × PrimeVue com o preset: mede estilos computados dos mesmos componentes
// nas duas páginas (tests/parity/react e examples/vue-consumer/parity.html) em 4 cenários
// (claro/escuro × padrão/Habilita) e falha se algum valor divergir.
// Rodar: npm run test:parity (precisa do .tgz instalado: npm run package:pack && npm run consumer:install:vue).
import assert from 'node:assert/strict';
import { existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { createServer } from 'vite';
import { chromium } from 'playwright';
import { projectRoot } from '../../scripts/library-entries.mjs';
import { pairs } from './pairs.mjs';
import { knownDivergences } from './known-divergences.mjs';

const reactRoot = resolve(projectRoot, 'tests/parity/react');
const vueRoot = resolve(projectRoot, 'examples/vue-consumer');
assert.ok(
  existsSync(resolve(vueRoot, 'node_modules/@eduarda.camilo/design-system/package.json')),
  'Rode npm run consumer:install:vue antes.',
);
const artifacts = resolve(projectRoot, 'artifacts');
mkdirSync(artifacts, { recursive: true });

const start = async (root, port) => {
  const server = await createServer({
    root,
    configFile: resolve(root, 'vite.config.ts'),
    logLevel: 'error',
    server: { host: '127.0.0.1', port, strictPort: true },
  });
  await server.listen();
  return server;
};
const servers = [await start(reactRoot, 4182), await start(vueRoot, 4183)];
const executablePath =
  process.env.CHROME_PATH ??
  ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome'].find(existsSync);
const browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });

const read = (page, selector, props, pseudo) =>
  page
    .locator(selector)
    .first()
    .evaluate(
      (el, [list, pseudo]) => {
        const style = getComputedStyle(el, pseudo || null);
        const color = (value) => (value.match(/rgba?\([^)]*\)/) ?? [value])[0];
        return list.map((prop) => {
          const name = typeof prop === 'string' ? prop : prop.reactProp;
          const value =
            !pseudo && (name === 'height' || name === 'width')
              ? `${Math.round(el.getBoundingClientRect()[name] * 100) / 100}px`
              : style[name];
          return typeof prop !== 'string' && prop.normalize === 'firstColor' ? color(value) : value;
        });
      },
      [props, pseudo],
    );

const failures = [];
try {
  for (const scenario of ['', 'dark=1', 'habilita=1', 'dark=1&habilita=1']) {
    const open = async (url) => {
      const page = await browser.newPage({ viewport: { width: 1280, height: 1600 } });
      page.on('pageerror', (error) => failures.push(`[${scenario}] erro de página: ${error.message}`));
      await page.goto(url, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(700);
      return page;
    };
    const react = await open(`http://127.0.0.1:4182/?${scenario}`);
    const vue = await open(`http://127.0.0.1:4183/parity.html?${scenario}`);
    for (const pair of pairs) {
      const reactProps = pair.props.map((prop) =>
        typeof prop === 'string' ? prop : { ...prop, reactProp: prop.reactProp },
      );
      const vueProps = pair.props.map((prop) =>
        typeof prop === 'string' ? prop : { ...prop, reactProp: prop.vueProp },
      );
      const [a, b] = await Promise.all([
        read(react, pair.react, reactProps, pair.reactPseudo),
        read(vue, pair.vue, vueProps, pair.vuePseudo),
      ]);
      pair.props.forEach((prop, index) => {
        const label = typeof prop === 'string' ? prop : prop.vueProp;
        if (a[index] === b[index]) return;
        const known = knownDivergences.find(
          (item) =>
            item.pair === pair.name && item.prop === label && (!item.scenario || item.scenario === scenario),
        );
        if (!known)
          failures.push(
            `[${scenario || 'claro/padrão'}] ${pair.name} › ${label}: DS=${a[index]} | PrimeVue=${b[index]}`,
          );
      });
    }
    if (!scenario || scenario === 'dark=1&habilita=1') {
      const tag = scenario ? 'dark-habilita' : 'light';
      await react.screenshot({ path: resolve(artifacts, `parity-react-${tag}.png`), fullPage: true });
      await vue.screenshot({ path: resolve(artifacts, `parity-primevue-${tag}.png`), fullPage: true });
    }
    await react.close();
    await vue.close();
  }
} finally {
  await browser.close();
  await Promise.all(servers.map((server) => server.close()));
}
assert.deepEqual(failures, [], `O preset PrimeVue divergiu do DS React:\n${failures.join('\n')}`);
console.log(
  `Paridade DS React × PrimeVue: ${pairs.length} pares em 4 cenários, sem divergências (exceto as documentadas).`,
);
