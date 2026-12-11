/**
 * Testes visuais pixel a pixel dos componentes além dos 6 base (Toggle, Progress Bar, Badge, Tooltip, Logo, Number Button,
 * Search, Text Area, Pagination, Calendar…): o React renderizado é comparado com as CAPTURAS DO FIGMA
 * (docs/<componente>/figma/*.png), variante a variante, mesmo padrão de tests/figma-visual.spec.ts.
 *
 * - Variantes e caixas: tests/support/figma-variants.ts (lidas do Figma). Estados Hover/Click via CDP; foco/digitação reais.
 * - Cada grupo (componente × tema) é um teste independente: uma falha não interrompe a suíte.
 * - Orçamentos por sistema operacional em tests/figma-budgets-extra.json (% máx. de pixels fora da tolerância por item e
 *   divergência máx. de dimensão). Plataforma sem calibração própria usa a de outra plataforma + PLATFORM_MARGIN pontos
 *   percentuais (anti-aliasing de texto difere entre FreeType/DirectWrite/CoreText); dimensões continuam estritas.
 *   Calibre com `UPDATE_BUDGETS=1 npx playwright test tests/figma-visual-extra.spec.ts` (grava na chave da plataforma atual).
 * - Tema: o Figma às vezes captura o conjunto "claro" sobre fundo escuro (e vice-versa). O tema do React segue o fundo da captura, exceto em KEY_DRIVEN (segue o nome do grupo).
 * - Tiras Figma | Código | Diff: test-results/figma/<componente>/<tema>/.
 */
import { test, expect } from '@playwright/test';
import { PNG } from 'pngjs';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { OUT, ROOT, readPng, crop, pixel, rgb, compare, openHarness, assertFont, type Metrics } from './support/figma';
import { VARIANTS as V1 } from './support/figma-variants';
import { VARIANTS_2 } from './support/figma-variants-2';
const VARIANTS = [...V1, ...VARIANTS_2];
import { luminance, parseLines, props as vp, renderExtra, type ExtraCase } from './support/figma-extra';

const BUDGET_FILE = join(ROOT, 'tests', 'figma-budgets-extra.json');
type Budget = { maxPct: number; maxDim: number };
const allBudgets: Record<string, Record<string, Budget>> = existsSync(BUDGET_FILE) ? JSON.parse(readFileSync(BUDGET_FILE, 'utf8')) : {};
const PLATFORM = process.platform;
const PLATFORM_MARGIN = 4;
const donor = ['linux', 'win32', 'darwin'].find((p) => p !== PLATFORM && allBudgets[p]);
const budgets: Record<string, Budget> = allBudgets[PLATFORM]
  ?? Object.fromEntries(Object.entries(allBudgets[donor ?? ''] ?? {}).map(([k, v]) => [k, { maxPct: v.maxPct + PLATFORM_MARGIN, maxDim: v.maxDim }]));
const measured: Record<string, Budget> = {};

type Adapter = (variant: string, theme: 'light' | 'dark') => Omit<ExtraCase, 'box' | 'name'> & { name?: string } | null;
const lc = (s: string) => s.toLowerCase();

const PLACEMENT: Record<string, string> = {
  'Bottom Center': 'bottom-center', 'Bottom Left': 'bottom-start', 'Bottom Right': 'bottom-end',
  'Top Center': 'top-center', 'Top Left': 'top-start', 'Top Right': 'top-end',
  'Left Top': 'left-start', 'Left Center': 'left-center', 'Left Bottom': 'left-end',
  'Right Top': 'right-start', 'Right Center': 'right-center', 'Right Bottom': 'right-end',
};
const MAY = { defaultMonth: '2025-05-01', value: '2025-05-10', getMarkers: 'sample' };

const CARD_VARIATIONS: Record<string, { parts: string[]; props?: Record<string, unknown>; image?: boolean }> = {
  V1: { parts: ['image', 'desc', 'infos', 'btn2'], image: true },
  V2: { parts: ['image', 'progress', 'desc', 'infos', 'btn2'], image: true },
  V3: { parts: ['image', 'progress', 'desc', 'btn2'], image: true },
  V4: { parts: ['image', 'progress', 'desc', 'btn1'], image: true },
  V5: { parts: ['desc', 'infos', 'btn1'] },
  V6: { parts: ['progress', 'desc', 'infos', 'btn2'] },
  V7: { parts: ['header', 'infos', 'btn2'] },
  V8: { parts: ['progress', 'desc', 'btn1'] },
  V9: { parts: ['header', 'desc', 'infos', 'btn1'], props: { title: 'Pães encantados do recanto paulista tes de quebra de linha' } },
  V10: { parts: ['header', 'desc', 'btn1'], props: { title: 'Pães encantados do recanto paulista', subtitle: 'Carreira Padaria', btnLabel: 'Editar', btnIcon: 'edit', style: { width: 296 } } },
};
const adapters: Record<string, Adapter> = {
  'card-variations': (v, theme) => {
    const c = CARD_VARIATIONS[v];
    return { spec: { component: 'SampleCard', theme, props: { parts: c.parts, ...c.props } }, mask: c.image ? [[16, 16, 366, 244]] : undefined };
  },
  'circular-progress': (v, theme) => ({ spec: { component: 'CircularProgress', theme, props: { value: 75, size: Number(vp(v)['Property 1'] === '45' ? 56 : vp(v)['Property 1']), 'aria-label': 'x' } } }),
  toggle: (v, theme) => {
    const p = vp(v);
    return { spec: { component: 'Toggle', theme, props: { size: lc(p.Size), 'aria-label': 'x', defaultChecked: p.Switched === 'true', disabled: p.State === 'Disabled' } }, hover: p.State === 'Hover' ? '.toggle' : undefined };
  },
  'progress-bar': (v, theme) => {
    const inline = v.endsWith('2');
    return { spec: { component: 'ProgressBar', theme, width: 298, props: { value: 88, title: 'Title Exemple', layout: inline ? 'inline' : 'stacked' } },
      // o Figma mostra o texto-modelo "000%" (número fixo de dígitos); a barra segue em 88%
      pre: (page) => page.evaluate(() => { document.querySelectorAll('.progress__percentage').forEach((e) => { e.textContent = '000%'; }); }) };
  },
  badge: (v, theme) => {
    const p = vp(v);
    const variant = lc(p.Variant === 'Sucess' ? 'success' : p.Variant === 'Error' ? 'error' : p.Variant);
    return { spec: { component: 'Badge', theme, props: p.Number === 'On' ? { variant, count: 1 } : { variant } } };
  },
  tooltip: (v, theme) => {
    const name = vp(v).Variant;
    return { spec: { component: 'TooltipBubble', theme, children: 'Text Exemple', props: name === 'Default' ? {} : { placement: PLACEMENT[name] } } };
  },
  logo: (v, theme) => ({ spec: { component: 'Logo', theme, props: { size: { Large: 'lg', Medium: 'md', Small: 'sm' }[vp(v).Size] } } }),
  'number-button': (v, theme) => {
    const p = vp(v);
    return { spec: { component: 'NumberButton', theme, props: { size: lc(p.Tamanho), defaultValue: 0, disabled: p.State === 'Disable' } }, hover: p.State === 'Hover' ? '.number-button__step:nth-of-type(2)' : undefined,
      // o Figma mostra o texto-modelo "000"
      pre: (page) => page.evaluate(() => { const o = document.querySelector('.number-button__value'); if (o) o.textContent = '000'; }) };
  },
  search: (v, theme) => {
    const p = vp(v);
    return {
      spec: { component: 'Search', theme, width: 180, props: { size: lc(p.Size), label: 'Input Label', required: true, help: true, placeholder: 'Placeholder', disabled: p.State === 'Disable' } },
      pre: async (page) => {
        if (p.State === 'Focus') await page.locator('input').focus();
        if (p.State === 'Typing') { await page.locator('input').click(); await page.keyboard.type('Placeholder'); }
      },
    };
  },
  textarea: (v, theme) => {
    const p = vp(v);
    const props: Record<string, unknown> = { label: 'Input Label', required: true, help: true, placeholder: 'Placeholder', maxLength: 500, showCounter: true };
    if (p.State === 'Error') Object.assign(props, { error: true, message: 'Error Mensage' });
    if (p.State === 'Disable') props.disabled = true;
    return {
      spec: { component: 'TextArea', theme, width: p.State === 'Error' || p.State === 'Disable' ? 180 : 196, props },
      pre: async (page) => {
        if (p.State === 'Active') await page.locator('textarea').focus();
        if (p.State === 'Typing') { await page.locator('textarea').click(); await page.keyboard.type('Placeholder'); }
        // o Figma usa o texto-modelo "000" no contador
        if (p.State !== 'Error' && p.State !== 'Disable') await page.evaluate(() => { const m = document.querySelector('.field__message'); if (m) m.textContent = 'Você pode usar até 000 caracteres.'; });
      },
    };
  },
  pagination: (_v, theme) => ({ spec: { component: 'StatefulPagination', theme, props: { page: 1, pageCount: 10, siblingCount: 1 } } }),
  calendar: (v, theme) => {
    const view = vp(`V=${v.split('=')[1]}`).V;
    if (view === 'Month') return { spec: { component: 'Calendar', theme, props: MAY } };
    return { spec: { component: 'Calendar', theme, props: { ...MAY, defaultView: lc(view) } } };
  },
};

const AREA_SLUG: Record<string, string> = {
  COMERCIAL: 'comercial', GERENCIAL: 'gerencial', 'INFRAESTRUTURA DE INFORMAÇÃO E COMUNICAÇÃO': 'infraestrutura-informacao-comunicacao',
  QUÍMICA: 'quimica', 'ELETRÔNICA E AUTOMAÇÃO': 'eletronica-automacao', METALMECÂNICA: 'metalmecanica', 'OPERAÇÃO DE TRANSPORTE': 'operacao-transporte',
  'PROTEÇÃO E REABILITAÇÃO DE ECOSISTEMAS': 'protecao-reabilitacao-ecossistemas', 'COMUNICAÇÃO MIDIÁTICA': 'comunicacao-midiatica',
  'DESENVOLVIMENTO DE SISTEMAS': 'desenvolvimento-sistemas', 'GESTÃO E PROMOÇÃO DE SAÚDE E BEM-ESTAR': 'saude-bem-estar', SEGURANÇA: 'seguranca',
  'MANUTENÇÃO E OPERAÇÃO': 'manutencao-operacao', 'MINERAÇÃO E EXTRAÇÃO': 'mineracao-extracao', 'OPERAÇÕES FINANCEIRAS': 'operacoes-financeiras',
  'TÊXTIL E VESTUÁRIO': 'textil-vestuario', 'CONTRUÇÃO E OBRAS': 'construcao-obras', DESIGN: 'design', 'GESTÃO E SEGURANÇA': 'gestao-seguranca',
  MANUFATURA: 'manufatura', MATERIAIS: 'materiais', 'SISTEMAS DE ENERGIA': 'sistemas-energia', 'PRODUÇÃO ALIMENTÍCIA': 'producao-alimenticia',
  AVATAR: 'avatar', Icon: 'icon', 'Icon-subtle': 'icon-subtle',
};
const CAL_EVENTS = [{ type: 'municipal', title: 'Example Text', time: '00:00 - 00:00' }, { type: 'evento', title: 'Example Text', time: '00:00 - 00:00' }];
const LOREM = "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's.";
const IMG_MASK: [number, number, number, number] = [16, 72, 366, 244];
Object.assign(adapters, {
  'area-icon': (v, theme) => {
    const p = vp(v);
    const area = AREA_SLUG[p.Type];
    return { spec: { component: 'AreaIcon', theme, props: { area, size: p.Size === 'Medium' ? 'md' : 'sm', ...(area === 'avatar' ? { initials: 'N' } : {}) } } };
  },
  'alert-box': (v, theme) => {
    const p = vp(v);
    return { spec: { component: 'AlertBox', theme, props: { state: lc(p.State), device: lc(p.Device), title: 'Você tem alterações não salvas. ', description: 'Se sair agora, suas modificações serão perdidas. Deseja sair sem salvar?', primaryAction: { label: 'Text Button' }, secondaryAction: { label: 'Text Button' } } } };
  },
  'table-row': (v, theme) => {
    const st = v.split('=')[1];
    const base = st.split('-')[0];
    return { spec: { component: 'SampleRow', theme, props: base === 'Secondary' ? { variant: 'secondary' } : base === 'Selected' ? { selected: true } : {} }, hover: /hover/i.test(st) ? '.table-row' : undefined };
  },
  card: (v, theme) => { const hv = v.endsWith('Hover'); return { spec: { component: 'SampleCard', theme, ...(hv ? { padding: 12 } : {}), props: { hovered: hv, progress: 75 } }, mask: [hv ? [IMG_MASK[0] + 12, IMG_MASK[1] + 12, IMG_MASK[2], IMG_MASK[3]] : IMG_MASK] }; },
  'card-sample': (v, theme) => {
    const p = vp(v);
    return { spec: { component: 'CardSample', theme, ...(p['Property 1'] === 'Hover' ? { padding: 12 } : {}), children: 'Texto de exemplo para o card', props: { device: lc(p.Type) } }, hover: p['Property 1'] === 'Hover' ? '.card-sample' : undefined };
  },
  'calendar-day': (v, theme) => {
    const st = v.split('=')[1];
    return { spec: { component: 'CalendarDay', theme, props: { day: 1, events: CAL_EVENTS, active: st === 'Active', disabled: st === 'disable', onSelect: 'noop' } }, hover: st === 'hover' ? '.calendar-day' : undefined };
  },
  footer: (v, theme) => v.endsWith('Mob')
    ? { spec: { component: 'Footer', theme, props: { device: 'mobile' } } }
    : { spec: { component: 'Footer', theme, props: { style: { width: 1440 } } }, viewport: { width: 1500, height: 900 } },
  'bottom-bar': (_v, theme) => ({ spec: { component: 'BottomBar', theme, width: 564, props: { items: Array.from({ length: 12 }, (_, i) => ({ label: `Ação ${i + 1}` })) } } }),
  'highlight-term-tooltip': (_v, theme) => ({ spec: { component: 'HighlightTermTooltip', theme, children: 'Este termo representa um conceito importante dentro do contexto apresentado. Ao destacar essa informação, o objetivo é ajudar na compreensão do conteúdo, oferecendo uma explicação clara e rápida sem interromper a navegação do usuário. Utilize este recurso para reforçar definições essenciais ao longo da experiência.' } }),
  'list-section-item': (_v: string, theme) => ({ spec: { component: 'ListSectionItem', theme, props: { title: 'Example title', description: 'Description 1', description2: 'Description 2', enabled: false, tag: 'sample', ...(_v.endsWith('Avatar') ? { avatar: 'sample' } : { visualIcon: 'add' }) } } }),
  modal: (_v, theme) => ({ spec: { component: 'Modal', theme, props: { title: 'Title Example', description: LOREM, primaryAction: { label: 'Text Button' }, secondaryAction: { label: 'Text Button' }, style: { height: 550 } } } }),
  breadcrumbs: (_v, theme) => ({ spec: { component: 'Breadcrumbs', theme, props: { items: Array.from({ length: 5 }, () => ({ label: 'Page title' })), size: 'md' } } }),
} satisfies Record<string, Adapter>);

/** O Figma captura muitos conjuntos "claros" sobre fundo escuro (e o contrário): por padrão o tema do React segue o fundo da captura. */
const KEY_DRIVEN = new Set(['tooltip']); // aqui o tema vem do nome do grupo (o fundo da captura não acompanha)

for (const g of VARIANTS) {
  const [comp, figmaTheme] = g.key.split(':') as [string, 'light' | 'dark'];
  const adapt = adapters[comp];
  if (!adapt) continue;
  test(`Figma × React: ${g.key}`, async ({ page }) => {
    test.setTimeout(240_000);
    await openHarness(page);
    await assertFont(page);
    const figma = readPng(g.png);
    const bgPx = pixel(figma, 8, 8);
    const bg = rgb(bgPx);
    const theme = KEY_DRIVEN.has(comp) ? figmaTheme : (luminance(bgPx) < 0.5 ? 'dark' : 'light');
    const results: Array<Metrics & { name: string }> = [];
    for (const it of parseLines(g.lines)) {
      const a = adapt(it.variant, theme);
      if (!a) continue;
      const c: ExtraCase = { ...a, name: a.name ?? it.variant, box: [it.x, it.y, it.w, it.h] };
      const shot = await renderExtra(page, c, bg);
      const fig = crop(figma, ...c.box);
      for (const [mx, my, mw, mh] of c.mask ?? []) PNG.bitblt(fig, shot, mx, my, mw, mh, mx, my);
      const fileName = c.name.replace(/[^\w]+/g, '_');
      const m = compare(fig, shot, join(OUT, comp, figmaTheme, `${fileName}.png`));
      results.push({ name: c.name, ...m });
    }
    const maxPct = Math.max(...results.map((m) => m.pct));
    const maxDim = Math.max(...results.map((m) => Math.max(m.dw, m.dh)));
    const mean = +(results.reduce((s, m) => s + m.pct, 0) / results.length).toFixed(2);
    measured[g.key] = { maxPct: Math.ceil(maxPct), maxDim };
    mkdirSync(join(OUT, comp, figmaTheme), { recursive: true });
    writeFileSync(join(OUT, comp, figmaTheme, 'results.json'), JSON.stringify({ key: g.key, themeUsed: theme, items: results.length, meanPct: mean, maxPct, maxDim, results }, null, 1));
    console.log(`${g.key}: ${results.length} itens, média ${mean}% / pior ${maxPct}% (${results.find((m) => m.pct === maxPct)?.name}), maior desvio de dimensão ${maxDim}px`);

    if (process.env.UPDATE_BUDGETS) return;
    const b = budgets[g.key];
    expect(b, `sem orçamento para ${g.key}: rode UPDATE_BUDGETS=1 npx playwright test tests/figma-visual-extra.spec.ts`).toBeTruthy();
    const over = results.filter((m) => m.pct > b.maxPct || Math.max(m.dw, m.dh) > b.maxDim);
    expect(over.map((m) => `${m.name}: ${m.pct}% dim ${m.dw}x${m.dh}`), `itens acima do orçamento (${b.maxPct}% / ${b.maxDim}px)`).toEqual([]);
  });
}

test.afterAll(() => {
  if (process.env.UPDATE_BUDGETS) {
    writeFileSync(BUDGET_FILE, JSON.stringify({ ...allBudgets, [PLATFORM]: { ...(allBudgets[PLATFORM] ?? {}), ...measured } }, null, 2) + '\n');
  }
});
