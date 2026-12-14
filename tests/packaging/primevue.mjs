// Nome sem .test/.spec para não entrar na descoberta da suíte Playwright.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { projectRoot } from '../../scripts/library-entries.mjs';

const read = (file) => readFileSync(resolve(projectRoot, file), 'utf8');
const pkg = JSON.parse(read('package.json'));
const preset = await import(resolve(projectRoot, 'lib/primevue.js'));
const tokensJson = JSON.parse(read('dist/json/tokens.json'));

test('exports /react, /primevue e /tokens apontam para arquivos que existem', () => {
  assert.deepEqual(pkg.exports['./react'], pkg.exports['.'], '/react = entrada principal de hoje');
  for (const file of [
    pkg.exports['./react'].import.default,
    pkg.exports['./react'].require.default,
    pkg.exports['./primevue'].default,
    pkg.exports['./primevue'].types,
    pkg.exports['./tokens'].default,
    pkg.exports['./tokens.json'],
    pkg.exports['./primevue/icons.css'],
    pkg.exports['./primevue/icons-compat.css'],
    pkg.exports['./primevue/holographic.css'],
  ]) {
    assert.ok(existsSync(resolve(projectRoot, file)), `faltando: ${file}`);
  }
  assert.equal(pkg.peerDependenciesMeta['@primeuix/themes'].optional, true);
  assert.equal(pkg.peerDependenciesMeta.react.optional, true, 'quem usa só /primevue não precisa de React');
});

test('/tokens: tokens.css e tokens.json trazem as mesmas variáveis', () => {
  const css = read('dist/css/tokens.css');
  for (const group of ['light', 'dark', 'size', 'typography', 'primitives']) {
    for (const [name, value] of Object.entries(tokensJson[group])) {
      assert.ok(css.includes(`--${name}: ${value};`), `tokens.css sem --${name} (${group})`);
    }
  }
});

test('preset: variantes, escuro e valores do DS', () => {
  for (const [label, definition] of [
    ['default', preset.dsPresetDefinition()],
    ['habilita', preset.dsPresetDefinition({ variant: 'habilita' })],
  ]) {
    const { light, dark } = definition.semantic.colorScheme;
    assert.ok(light && dark, `${label}: colorScheme claro e escuro`);
    assert.equal(Object.keys(definition.semantic.primary).length, 11, `${label}: primary 50..950`);
    assert.notEqual(light.content.background, dark.content.background, `${label}: escuro diferente do claro`);
    // Cores dependentes do modo só podem viver em colorScheme; no resto do componente seriam valores do tema claro no escuro.
    for (const [name, component] of Object.entries(definition.components)) {
      const { colorScheme, ...common } = component;
      void colorScheme;
      assert.ok(
        !/#[0-9a-f]{6}/i.test(JSON.stringify(common)),
        `${label}: ${name} tem cor fora de colorScheme`,
      );
    }
  }
  const d = preset.dsPresetDefinition();
  const h = preset.dsPresetDefinition({ variant: 'habilita' });
  assert.equal(d.semantic.colorScheme.light.primary.color, '#BF340F');
  assert.equal(h.semantic.colorScheme.light.primary.color, '#123F7E');
  assert.equal(d.semantic.colorScheme.dark.content.background, '#22272A');
  assert.equal(d.semantic.primary['600'], '#E84910');
  assert.equal(h.semantic.primary['600'], '#105DAE');
  assert.equal(d.primitive.borderRadius.lg, '12px');
  assert.ok(preset.DsPreset && preset.DsHabilitaPreset && preset.default === preset.DsPreset);
});

test('mapa PrimeIcons -> Material Symbols só usa nomes que existem na fonte', () => {
  const names = new Set(
    [...read('node_modules/@material-symbols/font-300/index.d.ts').matchAll(/"([a-z0-9_]+)"/g)].map(
      (m) => m[1],
    ),
  );
  for (const [pi, symbol] of Object.entries(preset.primeIconToMaterialSymbol)) {
    assert.ok(pi.startsWith('pi-'), pi);
    assert.ok(names.has(symbol), `${pi} -> ${symbol} não existe em Material Symbols`);
  }
  for (const pi of [
    'pi-check',
    'pi-times',
    'pi-chevron-down',
    'pi-search',
    'pi-trash',
    'pi-pencil',
    'pi-plus',
    'pi-info-circle',
    'pi-exclamation-triangle',
  ]) {
    assert.ok(preset.primeIconToMaterialSymbol[pi], `${pi} sem equivalente`);
  }
});
