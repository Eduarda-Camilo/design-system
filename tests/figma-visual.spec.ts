/**
 * Testes visuais: o React renderizado é comparado com as CAPTURAS DO FIGMA (docs/<componente>/figma/*.png),
 * recorte a recorte, nunca com um snapshot do próprio código.
 *
 * - Estados Hover/Click são forçados via CDP (:hover / :hover+:active reais), Disable via atributo `disabled`.
 * - Cada grupo (componente × tema) tem um ORÇAMENTO em tests/figma-budgets.json (% máx. de pixels fora da
 *   tolerância por item e divergência máxima de dimensão). O teste falha se algum item estourar o orçamento
 *   (regressão). Para apertar, reduza os números no JSON; `npm run test:update-budgets` regrava a partir do medido.
 * - Tiras Figma | Código | Diff ficam em test-results/figma/<componente>/<tema>/.
 */
import { test, expect } from '@playwright/test';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import {
  OUT, ROOT, readPng, readJson, crop, pixel, rgb, compare, openHarness, renderCase, assertFont,
  type HarnessSpec, type ForcedState, type Metrics,
} from './support/figma';

const BUDGET_FILE = join(ROOT, 'tests', 'figma-budgets.json');
type Budget = { maxPct: number; maxDim: number };
const allBudgets: Record<string, Record<string, Budget>> = JSON.parse(readFileSync(BUDGET_FILE, 'utf8'));
/**
 * O anti-aliasing do texto muda por sistema operacional (FreeType no Linux, DirectWrite no Windows, CoreText no macOS), então
 * os orçamentos são POR PLATAFORMA. Plataforma sem calibração própria usa a do Linux + PLATFORM_MARGIN pontos percentuais
 * (só para o resíduo de texto; dimensões continuam estritas e os testes de estado/cores não dependem disso).
 * Calibre a sua com `npm run test:update-budgets` (grava na chave da plataforma atual).
 */
const PLATFORM = process.platform;
const PLATFORM_MARGIN = 4;
/** Grupos com texto fino (peso 400) em área pequena sofrem mais com o anti-aliasing do SO; a cor do fundo é garantida pela checagem `flat`. */
const GROUP_MARGIN: Record<string, number> = { 'tags:light': 9, 'tags:dark': 9 };
const budgets: Record<string, Budget> = allBudgets[PLATFORM]
  ?? Object.fromEntries(Object.entries(allBudgets.linux).map(([k, v]) => [k, { maxPct: v.maxPct + (GROUP_MARGIN[k] ?? PLATFORM_MARGIN), maxDim: v.maxDim }]));
const measured: Record<string, Budget> = {};

interface Case {
  name: string;
  spec: HarnessSpec;
  forced?: ForcedState;
  /** Recorte no PNG do Figma: x, y, w, h. */
  box: [number, number, number, number];
}
interface Group {
  key: string; // componente:tema
  png: string;
  cases: (bg: string) => Case[];
  /** Pontos (relativos ao recorte) de fundo chapado, sem texto/ícone: a cor deve bater com o Figma independente do SO (diferença máx. de canal 4). */
  flat?: Array<[number, number]>;
}

const themes = ['light', 'dark'] as const;
const stateOf = (s: string): { forced?: ForcedState; disabled: boolean } =>
  s === 'Hover' ? { forced: 'hover', disabled: false } : s === 'Click' ? { forced: 'active', disabled: false } : { disabled: s === 'Disable' };
const r = Math.round;

function buttonGroups(): Group[] {
  const raw = readJson('docs/button/figma-variants-raw.json') as any[];
  const sets: Record<string, [string, string]> = { light: ['5608:389', 'docs/button/figma/5608-389-light-full.png'], dark: ['26219:9795', 'docs/button/figma/26219-9795-dark-full.png'] };
  return themes.map((theme) => ({
    key: `button:${theme}`,
    png: sets[theme][1],
    cases: () =>
      raw.filter((i) => i.set === sets[theme][0]).map((i) => {
        const st = stateOf(i.state);
        const pos = i.positionIcon === 'Left' ? 'left' : i.positionIcon === 'Right' ? 'right' : undefined;
        return {
          name: `${i.variant}_${i.size}_${i.state}_${i.positionIcon}`,
          forced: st.forced,
          box: [r(i.x), r(i.y), r(i.width), r(i.height)] as Case['box'],
          spec: { component: 'Button', theme, children: 'Text Button', props: { variant: i.variant.toLowerCase(), size: i.size.toLowerCase(), iconPosition: pos, disabled: st.disabled } },
        };
      }),
  }));
}

function actionIconGroups(): Group[] {
  const raw = readJson('docs/action-icon/figma-variants-raw.json') as any[];
  const sets: Record<string, [string, string]> = { light: ['5608:827', 'docs/action-icon/figma/5608-827-light.png'], dark: ['26219:10497', 'docs/action-icon/figma/26219-10497-dark.png'] };
  return themes.map((theme) => ({
    key: `action-icon:${theme}`,
    png: sets[theme][1],
    cases: () =>
      raw.filter((i) => i.set === sets[theme][0]).map((i) => {
        const st = stateOf(i.state);
        return {
          name: `${i.variant}_${i.size}_${i.state}`,
          forced: st.forced,
          box: [r(i.x), r(i.y), r(i.width), r(i.height)] as Case['box'],
          spec: { component: 'ActionIcon', theme, props: { 'aria-label': 'Adicionar', variant: i.variant.toLowerCase(), size: i.size.toLowerCase(), disabled: st.disabled } },
        };
      }),
  }));
}

function checkboxGroups(): Group[] {
  const raw = readJson('docs/checkbox/inventory.json') as any[];
  const png: Record<string, string> = { light: 'docs/checkbox/figma/1477-377-light.png', dark: 'docs/checkbox/figma/25405-5995-dark.png' };
  return themes.map((theme) => ({
    key: `checkbox:${theme}`,
    png: png[theme],
    cases: () =>
      raw.filter((i) => i.theme === theme).map((i) => {
        const st = stateOf(i.state === 'Selected' ? 'Default' : i.state);
        const radio = i.variant === 'Radio buttons';
        const noText = i.side === 'No text';
        return {
          name: `${radio ? 'Radio' : 'Checkbox'}_${i.state}_${i.side}`,
          forced: st.forced,
          box: [r(i.x), r(i.y), r(i.width), r(i.height)] as Case['box'],
          width: r(i.width),
          spec: {
            component: radio ? 'Radio' : 'Checkbox', theme, width: r(i.width),
            props: { label: noText ? undefined : 'Placeholder', 'aria-label': 'Placeholder', boxSide: i.side === 'Right' ? 'right' : 'left', disabled: st.disabled, defaultChecked: i.state === 'Selected', name: 'g' },
          },
        } as Case;
      }),
  }));
}

function tagGroups(): Group[] {
  const raw = readJson('docs/tags/inventory.json') as any[];
  const png: Record<string, string> = { light: 'docs/tags/figma/6029-1994-light.png', dark: 'docs/tags/figma/27553-20227-dark.png' };
  return themes.map((theme) => ({
    key: `tags:${theme}`,
    png: png[theme],
    flat: [[3, 14], [136, 14], [70, 2], [70, 25]],
    cases: () =>
      raw.filter((i) => i.theme === theme).map((i) => ({
        name: `${i.variant}_${i.fillRow === 0 ? 'overlay100' : 'overlay200'}`,
        box: [r(i.x), r(i.y), r(i.width), r(i.height)] as Case['box'],
        spec: { component: 'Tag', theme, children: 'Text Content', props: { variant: i.variant.toLowerCase(), fill: i.fillRow === 0 ? 'overlay-100' : 'overlay-200', iconLeft: true, iconRight: true } },
      })),
  }));
}

const AV_SIZE: Record<string, string> = { 'Extra Small': 'xs', Small: 'sm', Medium: 'md', Large: 'lg', 'Extra Large': 'xl' };
const AV_PAD = 20;
function avatarGroups(): Group[] {
  const lines = readFileSync(join(ROOT, 'docs/avatar/inventory-nodes.txt'), 'utf8').split(/\r?\n/).filter((l) => l.includes('|'));
  const png: Record<string, string> = { light: 'docs/avatar/figma/17423-1580-light.png', dark: 'docs/avatar/figma/24962-3494-dark.png' };
  return themes.map((theme) => ({
    key: `avatar:${theme}`,
    png: png[theme],
    cases: () =>
      lines.map((l) => l.split('|')).filter((p) => p[0] === theme).map((p) => {
        const [, , size, state, type, x, y, px] = p;
        const props: Record<string, unknown> = { size: AV_SIZE[size] };
        if (type === 'Image') props.src = 'sample'; else props.initials = 'N';
        if (state.startsWith('Selected')) props.selected = true;
        if (state === 'Notification') props.notification = true;
        if (state.endsWith('+ Remove')) props.onRemove = true;
        return {
          name: `${size}_${state}_${type}`.replace(/\s+/g, '').replace('+', 'Plus'),
          box: [r(+x) - AV_PAD, r(+y) - AV_PAD, +px + AV_PAD * 2, +px + AV_PAD * 2] as Case['box'],
          spec: { component: 'Avatar', theme, padding: AV_PAD, props },
        };
      }),
  }));
}

const groups: Group[] = [...buttonGroups(), ...actionIconGroups(), ...checkboxGroups(), ...tagGroups(), ...avatarGroups()];

for (const g of groups) {
  test(`Figma × React: ${g.key}`, async ({ page }) => {
    test.setTimeout(240_000);
    await openHarness(page);
    await assertFont(page);
    const figma = readPng(g.png);
    const bg = rgb(pixel(figma, 8, 8));
    const results: Array<Metrics & { name: string }> = [];
    const flatErrors: string[] = [];
    for (const c of g.cases(bg)) {
      const [x, y, w, h] = c.box;
      const shot = await renderCase(page, { ...c.spec, background: bg }, c.forced);
      const m = compare(crop(figma, x, y, w, h), shot, join(OUT, ...g.key.split(':'), `${c.name}.png`));
      results.push({ name: c.name, ...m });
      for (const [fx, fy] of g.flat ?? []) {
        const a = pixel(crop(figma, x, y, w, h), fx, fy);
        const b = pixel(shot, fx, fy);
        const d = Math.max(...a.map((v, k) => Math.abs(v - b[k])));
        if (d > 4) flatErrors.push(`${c.name} (${fx},${fy}): Figma ${a} × código ${b}`);
      }
    }
    const maxPct = Math.max(...results.map((m) => m.pct));
    const maxDim = Math.max(...results.map((m) => Math.max(m.dw, m.dh)));
    const mean = +(results.reduce((s, m) => s + m.pct, 0) / results.length).toFixed(2);
    measured[g.key] = { maxPct: Math.ceil(maxPct), maxDim };
    mkdirSync(join(OUT, ...g.key.split(':')), { recursive: true });
    writeFileSync(join(OUT, ...g.key.split(':'), 'results.json'), JSON.stringify({ key: g.key, items: results.length, meanPct: mean, maxPct, maxDim, results }, null, 1));
    console.log(`${g.key}: ${results.length} itens, média ${mean}% / pior ${maxPct}% (${results.find((m) => m.pct === maxPct)?.name}), maior desvio de dimensão ${maxDim}px`);

    expect(flatErrors, 'cor de fundo chapado diferente do Figma').toEqual([]);
    if (process.env.UPDATE_BUDGETS) return;
    const b = budgets[g.key];
    expect(b, `sem orçamento para ${g.key}: rode npm run test:update-budgets`).toBeTruthy();
    const over = results.filter((m) => m.pct > b.maxPct || Math.max(m.dw, m.dh) > b.maxDim);
    expect(over.map((m) => `${m.name}: ${m.pct}% dim ${m.dw}x${m.dh}`), `itens acima do orçamento (${b.maxPct}% / ${b.maxDim}px)`).toEqual([]);
  });
}

test.afterAll(() => {
  if (process.env.UPDATE_BUDGETS) {
    writeFileSync(BUDGET_FILE, JSON.stringify({ ...allBudgets, [PLATFORM]: { ...(allBudgets[PLATFORM] ?? {}), ...measured } }, null, 2) + '\n');
  }
});
