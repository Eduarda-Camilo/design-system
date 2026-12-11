/**
 * Componentes 7–12 (Toggle, Progress Bar, Badge, Tooltip, Logo): geometria, tipografia e tokens conferidos contra os VALORES
 * lidos do Figma (Design System DN, KDg6yfY533rksuzdYeYnmm) via Plugin API — nós e medidas citados em cada teste.
 * Estados são reais (mouse hover, atributo disabled). Os valores esperados de cor são resolvidos a partir dos tokens
 * (dist/css) usados nos bindings do Figma, então não dependem de SO nem de anti-aliasing.
 * Pendente: comparação de pixels com capturas do Figma (docs/<componente>/figma/*.png) — ver README.
 */
import { test, expect, type Page } from '@playwright/test';
import { openHarness } from './support/figma';

async function mount(page: Page, spec: object) {
  await page.evaluate((s) => (window as any).__mount(s), spec);
  await page.evaluate(() => document.fonts.ready);
}
async function token(page: Page, name: string) {
  return page.evaluate((n) => {
    const p = document.createElement('i');
    p.style.color = `var(${n})`;
    document.body.appendChild(p);
    const c = getComputedStyle(p).color;
    p.remove();
    return c;
  }, name);
}
const rect = (page: Page, sel: string) =>
  page.locator(sel).first().evaluate((e) => {
    const r = e.getBoundingClientRect();
    const root = document.getElementById('stage')!.getBoundingClientRect();
    return { x: +(r.x - root.x).toFixed(1), y: +(r.y - root.y).toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) };
  });
const style = (page: Page, sel: string, props: string[], pseudo?: string) =>
  page.locator(sel).first().evaluate((e, [ps, pseudo]) => {
    const cs = getComputedStyle(e, (pseudo as string) || null);
    return Object.fromEntries((ps as string[]).map((p) => [p, cs.getPropertyValue(p)]));
  }, [props, pseudo ?? ''] as [string[], string]);

test.beforeEach(async ({ page }) => { await openHarness(page); });

// ---------- Toggle (6034:960) ----------
for (const theme of ['light', 'dark'] as const) {
  for (const size of ['lg', 'xs'] as const) {
    for (const on of [false, true]) {
      for (const state of ['Default', 'Hover', 'Disabled'] as const) {
        test(`Toggle ${theme} ${size.toUpperCase()} ${state} ${on ? 'on' : 'off'}`, async ({ page }) => {
          await mount(page, { component: 'Toggle', theme, background: theme === 'dark' ? '#22272A' : '#fff', props: { size, 'aria-label': 'x', defaultChecked: on, disabled: state === 'Disabled' } });
          if (state === 'Hover') await page.locator('.toggle').hover();
          const [W, H, T] = size === 'lg' ? [54, 28, 24] : [38, 20, 16];
          const track = await rect(page, '.toggle__track');
          const thumb = await rect(page, '.toggle__thumb');
          expect(track).toMatchObject({ w: W, h: H });
          expect(thumb).toMatchObject({ w: T, h: T, y: 2 });
          expect(thumb.x).toBeCloseTo(on ? W - 2 - T : 2, 0);
          const ts = await style(page, '.toggle__track', ['background-color', 'box-shadow', 'border-top-left-radius', 'padding-left']);
          expect(ts['border-top-left-radius']).toBe('16px');
          expect(ts['padding-left']).toBe('2px');
          const thumbBg = (await style(page, '.toggle__thumb', ['background-color']))['background-color'];
          if (!on || state === 'Disabled') {
            expect(ts['background-color']).toBe(await token(page, '--Background-Neutral-Overlay-Neutral-Overlay-50'));
            expect(ts['box-shadow']).toContain(await token(page, '--Stroke-Neutral-Neutral-200'));
            expect(ts['box-shadow']).toContain('0px 0px 0px 1px');
            expect(thumbBg).toBe(await token(page, state === 'Default' ? '--Background-Primary-Primary-700' : state === 'Hover' ? '--Background-Primary-Primary-600' : '--Background-Primary-Overlay-Primary-Overlay-300')); // Disabled+On: trilha do Off e bolinha Primary Overlay 300 (Figma atualizado)
          } else {
            expect(ts['background-color']).toBe(await token(page, '--Background-Primary-Primary-700'));
            expect(ts['box-shadow']).toBe('none');
            expect(thumbBg).toBe(await token(page, state === 'Default' ? '--Background-Neutral-Neutral-50' : '--Background-Neutral-Overlay-Neutral-Overlay-700'));
          }
        });
      }
    }
  }
}

test('Toggle: Espaço alterna, role=switch, disabled bloqueia', async ({ page }) => {
  await mount(page, { component: 'Toggle', props: { 'aria-label': 'Notificações' } });
  const sw = page.getByRole('switch', { name: 'Notificações' });
  await page.keyboard.press('Tab');
  await expect(sw).toBeFocused();
  await page.keyboard.press('Space');
  await expect(sw).toBeChecked();
  await mount(page, { component: 'Toggle', props: { 'aria-label': 'x', disabled: true } });
  await expect(page.getByRole('switch')).toBeDisabled();
});

// ---------- Progress Bar (18641:699) ----------
test('Progress Bar variante 1 (298px): título, % na linha, barra 8px', async ({ page }) => {
  await mount(page, { component: 'ProgressBar', width: 298, props: { value: 66, title: 'Title Exemple', layout: 'stacked' } });
  expect((await rect(page, '.progress'))).toMatchObject({ w: 298, h: 32 });
  expect(await rect(page, '.progress__header')).toMatchObject({ y: 0, h: 20 });
  const bar = await rect(page, '.progress__bar');
  expect(bar).toMatchObject({ y: 24, h: 8, w: 298 });
  expect((await rect(page, '.progress__fill')).w).toBeCloseTo(298 * 0.66, 0);
  const title = await style(page, '.progress__title', ['font-size', 'line-height', 'font-weight', 'color']);
  expect(title).toMatchObject({ 'font-size': '14px', 'line-height': '20px', 'font-weight': '400', color: await token(page, '--Text-Neutral-Neutral-900') });
  const pct = await style(page, '.progress__percentage', ['font-size', 'line-height', 'font-weight', 'color', 'text-align']);
  expect(pct).toMatchObject({ 'font-size': '14px', 'line-height': '20px', 'font-weight': '700', color: await token(page, '--Text-Neutral-Neutral-700'), 'text-align': 'right' });
  expect((await style(page, '.progress__bar', ['background-color', 'border-top-left-radius']))['background-color']).toBe(await token(page, '--Background-Neutral-Overlay-Neutral-Overlay-100'));
  expect((await style(page, '.progress__fill', ['background-color']))['background-color']).toBe(await token(page, '--Background-Primary-Primary-600'));
});

test('Progress Bar variante 2 (298px): barra + % ao lado (32px, Body-XXS bold)', async ({ page }) => {
  await mount(page, { component: 'ProgressBar', width: 298, props: { value: 88, title: 'Title Exemple', layout: 'inline' } });
  expect(await rect(page, '.progress')).toMatchObject({ w: 298, h: 42 });
  expect(await rect(page, '.progress__header')).toMatchObject({ h: 20 });
  expect(await rect(page, '.progress__row')).toMatchObject({ y: 24, h: 18 });
  expect(await rect(page, '.progress__bar')).toMatchObject({ x: 0, y: 29, w: 258, h: 8 });
  expect(await rect(page, '.progress__percentage')).toMatchObject({ x: 266, w: 32, h: 18 });
  const pct = await style(page, '.progress__percentage', ['font-size', 'line-height', 'font-weight']);
  expect(pct).toMatchObject({ 'font-size': '12px', 'line-height': '18px', 'font-weight': '700' });
  expect((await rect(page, '.progress__fill')).w).toBeCloseTo(258 * 0.88, 0);
});

test('Progress Bar: semântica ARIA e limites 0–100', async ({ page }) => {
  await mount(page, { component: 'ProgressBar', width: 298, props: { value: 150, title: 'Envio' } });
  const pb = page.getByRole('progressbar', { name: 'Envio' });
  await expect(pb).toHaveAttribute('aria-valuenow', '100');
  await mount(page, { component: 'ProgressBar', width: 298, props: { value: -5, title: 'Envio' } });
  await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0');
});

// ---------- Badge (5920:3307…) ----------
const badgeTokens: Record<string, [string, string]> = {
  error: ['--Background-Semantic-Danger-Danger-600', '--Text-Neutral-Light'],
  warning: ['--Background-Semantic-Warning-Warning-600', '--Text-Neutral-Light'],
  info: ['--Background-Semantic-Info-Info-600', '--Text-Neutral-Light'],
  success: ['--Background-Semantic-Sucess-Sucess-700', '--Text-Neutral-Light'],
  disable: ['--Background-Neutral-Overlay-Neutral-Overlay-350', '--Text-Neutral-Neutral-950'],
};
for (const theme of ['light', 'dark'] as const) {
  for (const [variant, [bg, fg]] of Object.entries(badgeTokens)) {
    test(`Badge ${theme} ${variant}: número 22px e bolinha 8px`, async ({ page }) => {
      await mount(page, { component: 'Badge', theme, props: { variant, count: 9 }, children: undefined });
      expect(await rect(page, '.badge')).toMatchObject({ w: 22, h: 22 });
      const s = await style(page, '.badge', ['background-color', 'color', 'font-size', 'line-height', 'font-weight', 'padding-left', 'padding-top']);
      expect(s).toMatchObject({ 'background-color': await token(page, bg), color: await token(page, fg), 'font-size': '10px', 'line-height': '14px', 'font-weight': '700', 'padding-left': '8px', 'padding-top': '4px' });
      await mount(page, { component: 'Badge', theme, props: { variant } });
      expect(await rect(page, '.badge')).toMatchObject({ w: 8, h: 8 });
      expect((await style(page, '.badge', ['background-color']))['background-color']).toBe(await token(page, bg));
    });
  }
}

// ---------- Tooltip (6034:1213) ----------
// placement → [largura, altura, conteúdo{x,y,w,h}, seta{x,y,w,h} | null, raios [tl,tr,br,bl]] (valores do Figma; texto "Text Exemple")
const tooltips: Record<string, [number, number, number[], number[] | null, number[]]> = {
  default: [99, 34, [0, 0, 99, 34], null, [8, 8, 8, 8]],
  'bottom-center': [99, 38, [0, 4, 99, 34], [45.5, 0, 8, 4], [8, 8, 8, 8]],
  'bottom-start': [99, 38, [0, 4, 99, 34], [0, 0, 8, 4], [0, 8, 8, 8]],
  'bottom-end': [99, 38, [0, 4, 99, 34], [91, 0, 8, 4], [8, 0, 8, 8]],
  'top-center': [99, 38, [0, 0, 99, 34], [45.5, 34, 8, 4], [8, 8, 8, 8]],
  'top-start': [99, 38, [0, 0, 99, 34], [0, 34, 8, 4], [8, 8, 8, 0]],
  'top-end': [99, 38, [0, 0, 99, 34], [91, 34, 8, 4], [8, 8, 0, 8]],
  'left-start': [103, 34, [0, 0, 99, 34], [99, 0, 4, 8], [8, 0, 8, 8]],
  'left-center': [103, 34, [0, 0, 99, 34], [99, 13, 4, 8], [8, 8, 8, 8]],
  'left-end': [103, 34, [0, 0, 99, 34], [99, 26, 4, 8], [8, 8, 0, 8]],
  'right-start': [103, 34, [4, 0, 99, 34], [0, 0, 4, 8], [0, 8, 8, 8]],
  'right-center': [103, 34, [4, 0, 99, 34], [0, 13, 4, 8], [8, 8, 8, 8]],
  'right-end': [103, 34, [4, 0, 99, 34], [0, 26, 4, 8], [8, 8, 8, 0]],
};
for (const theme of ['light', 'dark'] as const) {
  for (const [placement, [W, H, c, a, radii]] of Object.entries(tooltips)) {
    test(`Tooltip ${theme} ${placement}: geometria, raios, seta e tokens`, async ({ page }) => {
      await mount(page, { component: 'TooltipBubble', theme, children: 'Text Exemple', props: placement === 'default' ? {} : { placement } });
      const root = await rect(page, '.tooltip');
      expect(Math.abs(root.w - W)).toBeLessThanOrEqual(1);
      expect(root.h).toBe(H);
      const content = await rect(page, '.tooltip__content');
      expect([content.x, content.y, content.h]).toEqual([c[0], c[1], c[3]]);
      expect(Math.abs(content.w - c[2])).toBeLessThanOrEqual(1);
      const cs = await style(page, '.tooltip__content', ['border-top-left-radius', 'border-top-right-radius', 'border-bottom-right-radius', 'border-bottom-left-radius', 'padding-left', 'padding-top', 'background-color', 'color', 'font-size', 'line-height', 'font-weight', 'box-shadow']);
      expect([cs['border-top-left-radius'], cs['border-top-right-radius'], cs['border-bottom-right-radius'], cs['border-bottom-left-radius']]).toEqual(radii.map((r) => `${r}px`));
      expect(cs).toMatchObject({ 'padding-left': '12px', 'padding-top': '8px', 'background-color': await token(page, '--Background-Neutral-Overlay-Neutral-Overlay-900'), color: await token(page, '--Text-Neutral-Neutral-950'), 'font-size': '12px', 'line-height': '18px', 'font-weight': '400' });
      expect(cs['box-shadow']).toContain('0px 0px 5px 1px');
      expect(cs['box-shadow']).toContain(await token(page, '--Shadow-Neutral-Overlay-Neutral-Overlay-100'));
      if (a) {
        const arrow = await rect(page, '.tooltip__arrow');
        expect([arrow.w, arrow.h]).toEqual([a[2], a[3]]);
        expect(Math.abs(arrow.x - a[0])).toBeLessThanOrEqual(1);
        expect(arrow.y).toBe(a[1]);
        expect((await style(page, '.tooltip__arrow', ['background-color']))['background-color']).toBe(await token(page, '--Background-Neutral-Overlay-Neutral-Overlay-900'));
      } else {
        await expect(page.locator('.tooltip__arrow')).toHaveCount(0);
      }
    });
  }
}

test('Tooltip: abre com hover e foco, fecha com Escape, aria-describedby', async ({ page }) => {
  await page.evaluate(() => (window as any).__mountTooltip());
  await page.getByRole('button', { name: 'Alvo' }).hover();
  await expect(page.getByRole('tooltip')).toHaveText('Dica');
  const id = await page.getByRole('tooltip').getAttribute('id');
  await expect(page.getByRole('button', { name: 'Alvo' })).toHaveAttribute('aria-describedby', id!);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('tooltip')).toHaveCount(0);
  await page.mouse.move(0, 0);
  await page.keyboard.press('Tab');
  await expect(page.getByRole('tooltip')).toHaveText('Dica');
});

// ---------- Logo (3677:10869 / 20570:713 / 3677:10904) ----------
for (const [size, w, h] of [['lg', 124, 32], ['md', 95, 24], ['sm', 73, 17]] as const) {
  test(`Logo ${size}: ${w}×${h} e cores dos tokens da marca`, async ({ page }) => {
    await mount(page, { component: 'Logo', props: { size } });
    expect(await rect(page, 'svg')).toMatchObject({ w, h });
    const fills = await page.locator('svg path').evaluateAll((ps) => ps.map((p) => getComputedStyle(p).fill));
    const text = await token(page, '--Brand-Text');
    const accent = await token(page, '--Brand-Accent');
    expect(fills).toEqual([text, text, text, text, accent, text]);
    await expect(page.getByRole('img', { name: 'SENAI' })).toBeVisible();
  });
}
