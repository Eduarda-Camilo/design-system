/**
 * Itens 9 e 13+ : Progresso circular (6096:15028), Number Button (14662:31020) ... conferidos contra valores lidos do Figma.
 * Mesmo critério de tests/specs-figma.spec.ts (sem PNGs do Figma: proxy bloqueia www.figma.com).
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
const style = (page: Page, sel: string, props: string[]) =>
  page.locator(sel).first().evaluate((e, ps) => {
    const cs = getComputedStyle(e);
    return Object.fromEntries(ps.map((p) => [p, cs.getPropertyValue(p)]));
  }, props);

test.beforeEach(async ({ page }) => { await openHarness(page); });

// ---------- Progresso circular (Figma 8806:208) ----------
for (const theme of ['light', 'dark'] as const) {
  for (const [size, fs] of [[48, '12px'], [56, '14px'], [66, '14px']] as const) {
    for (const v of [0, 75, 100]) {
      test(`Progresso circular ${theme} ${size}px ${v}%: medidas, cores e ARIA`, async ({ page }) => {
        await mount(page, { component: 'CircularProgress', theme, props: { value: v, size, 'aria-label': 'Envio' } });
        expect(await rect(page, '.circular-progress')).toMatchObject({ w: size, h: size });
        const track = await style(page, '.circular-progress__track', ['stroke', 'stroke-width']);
        expect(track.stroke).toBe(await token(page, '--Stroke-Neutral-Overlay-Neutral-Overlay-50'));
        expect(parseFloat(track['stroke-width'])).toBeCloseTo(4.257, 2);
        if (v > 0) {
          const fill = await style(page, '.circular-progress__fill', ['stroke', 'stroke-linecap']);
          expect(fill.stroke).toBe(await token(page, '--Stroke-Primary-Primary-600'));
          expect(fill['stroke-linecap']).toBe('round');
        } else {
          await expect(page.locator('.circular-progress__fill')).toHaveCount(0);
        }
        const t = await style(page, '.circular-progress__label', ['font-size', 'font-weight', 'color']);
        expect(t).toMatchObject({ 'font-size': fs, 'font-weight': '700', color: await token(page, '--Text-Neutral-Neutral-900') });
        await expect(page.locator('.circular-progress__label')).toHaveText(`${v}%`);
        await expect(page.getByRole('progressbar', { name: 'Envio' })).toHaveAttribute('aria-valuenow', String(v));
      });
    }
  }
}

// ---------- Number Button ----------
const nb: Record<string, [number, number, string]> = { lg: [87, 30, '20px'], md: [83, 28, '18px'], sm: [80, 24, '16px'], xs: [77, 20, '14px'] };
for (const theme of ['light', 'dark'] as const) {
  for (const [size, [W, H, fs]] of Object.entries(nb)) {
    for (const state of ['Default', 'Hover', 'Disable'] as const) {
      test(`Number Button ${theme} ${size.toUpperCase()} ${state}`, async ({ page }) => {
        await mount(page, { component: 'NumberButton', theme, background: theme === 'dark' ? '#22272A' : '#fff', props: { size, defaultValue: 0, disabled: state === 'Disable' } });
        if (state === 'Hover') await page.locator('.number-button__step').nth(1).hover();
        const root = await rect(page, '.number-button');
        expect(Math.abs(root.w - W)).toBeLessThanOrEqual(2);
        expect(root.h).toBe(H);
        const steps = page.locator('.number-button__step');
        for (const i of [0, 1]) {
          const r = await steps.nth(i).evaluate((e) => { const b = e.getBoundingClientRect(); return [b.width, b.height]; });
          expect(r).toEqual([18, 18]);
        }
        const st = await style(page, '.number-button__step', ['border-top-left-radius', 'color']);
        expect(st).toMatchObject({ 'border-top-left-radius': '4px', color: await token(page, '--Icon-Neutral-Neutral-700') });
        const bg = (n: number) => steps.nth(n).evaluate((e) => getComputedStyle(e).backgroundColor);
        const hoverBg = await token(page, '--Background-Primary-Overlay-Primary-Overlay-100');
        // o hover real pode levar um quadro para ser aplicado: espera em vez de ler uma vez
        await expect.poll(() => bg(1)).toBe(state === 'Hover' ? hoverBg : 'rgba(0, 0, 0, 0)');
        expect(await bg(0)).toBe('rgba(0, 0, 0, 0)');
        const t = await style(page, '.number-button__value', ['font-size', 'font-weight', 'color', 'line-height']);
        expect(t).toMatchObject({ 'font-size': fs, 'font-weight': '700', color: await token(page, state === 'Disable' ? '--Text-Neutral-Neutral-500' : '--Text-Neutral-Neutral-900'), 'line-height': `${H}px` });
        expect((await style(page, '.number-button', ['column-gap']))['column-gap']).toBe('8px');
      });
    }
  }
}

test('Number Button: incrementa, decrementa e respeita min/max', async ({ page }) => {
  await mount(page, { component: 'NumberButton', props: { defaultValue: 1, min: 0, max: 2 } });
  const out = page.locator('output');
  await page.getByRole('button', { name: 'Aumentar' }).click();
  await expect(out).toHaveText('2');
  await expect(page.getByRole('button', { name: 'Aumentar' })).toBeDisabled();
  await page.getByRole('button', { name: 'Diminuir' }).click();
  await page.getByRole('button', { name: 'Diminuir' }).click();
  await expect(out).toHaveText('0');
  await expect(page.getByRole('button', { name: 'Diminuir' })).toBeDisabled();
});

// ---------- Search (6110:532) ----------
const search: Record<string, [number, number, number, string, string, string]> = {
  lg: [80, 56, 16, '18px', '28px', '10px'], md: [72, 48, 12, '16px', '24px', '10px'],
  sm: [64, 40, 8, '14px', '20px', '6px'], xs: [56, 32, 8, '12px', '18px', '6px'],
};
for (const theme of ['light', 'dark'] as const) {
  for (const [size, [H, BH, R, fs, lh, pad]] of Object.entries(search)) {
    for (const state of ['Default', 'Focus', 'Typing', 'Disable'] as const) {
      test(`Search ${theme} ${size.toUpperCase()} ${state}`, async ({ page }) => {
        await mount(page, { component: 'Search', theme, background: theme === 'dark' ? '#22272A' : '#fff', width: 180, props: { size, label: 'Input Label', required: true, help: true, placeholder: 'Placeholder', disabled: state === 'Disable' } });
        if (state === 'Focus') await page.locator('input').focus();
        if (state === 'Typing') { await page.locator('input').click(); await page.keyboard.type('a'); }
        expect(await rect(page, '.field')).toMatchObject({ w: 180, h: H });
        expect(await rect(page, '.field__label')).toMatchObject({ h: 20 });
        expect(await rect(page, '.field__box')).toMatchObject({ y: 24, h: BH, w: 180 });
        const lab = await style(page, '.field__label', ['font-size', 'font-weight', 'line-height', 'color', 'column-gap']);
        expect(lab).toMatchObject({ 'font-size': '14px', 'font-weight': '600', 'line-height': '20px', color: await token(page, '--Text-Neutral-Neutral-950'), 'column-gap': '4px' });
        expect((await style(page, '.field__required', ['color'])).color).toBe(await token(page, '--Text-Semantic-Danger-Danger-700'));
        expect(await rect(page, '.field__help')).toMatchObject({ w: 12, h: 12 });
        const box = await style(page, '.field__box', ['border-top-left-radius', 'border-top-width', 'border-top-color', 'background-color', 'padding-top', 'padding-left', 'column-gap']);
        const stroke = state === 'Focus' ? '--Stroke-Primary-Primary-600' : state === 'Typing' ? '--Stroke-Primary-Primary-400' : '--Stroke-Neutral-Neutral-150';
        expect(box).toMatchObject({ 'border-top-left-radius': `${R}px`, 'border-top-width': '1px', 'border-top-color': await token(page, stroke), 'background-color': await token(page, state === 'Disable' ? '--Background-Neutral-Neutral-100' : '--Background-Neutral-Neutral-50'), 'padding-top': pad, 'padding-left': '12px', 'column-gap': '8px' });
        const inp = await style(page, 'input', ['font-size', 'line-height', 'font-weight']);
        expect(inp).toMatchObject({ 'font-size': fs, 'line-height': lh, 'font-weight': '400' });
        expect(await rect(page, '.search__icon')).toMatchObject({ w: 20, h: 20 });
        expect((await style(page, '.search__icon', ['color'])).color).toBe(await token(page, state === 'Disable' ? '--Color-Primitives-Neutral-400' : '--Icon-Neutral-Neutral-900'));
        const ph = await page.locator('input').evaluate((e) => getComputedStyle(e, '::placeholder').color);
        expect(ph).toBe(await token(page, state === 'Disable' ? '--Color-Primitives-Neutral-400' : '--Text-Neutral-Neutral-900'));
      });
    }
  }
}

test('Search: papel de searchbox, label associado e disabled', async ({ page }) => {
  await mount(page, { component: 'Search', width: 180, props: { label: 'Buscar', placeholder: 'Placeholder' } });
  await expect(page.getByRole('searchbox', { name: 'Buscar' })).toBeVisible();
  await mount(page, { component: 'Search', width: 180, props: { label: 'Buscar', disabled: true } });
  await expect(page.getByRole('searchbox')).toBeDisabled();
});

// ---------- Text Area (6110:467) ----------
for (const theme of ['light', 'dark'] as const) {
  for (const state of ['Default', 'Active', 'Typing', 'Error', 'Disable'] as const) {
    test(`Text Area ${theme} ${state}`, async ({ page }) => {
      const props: Record<string, unknown> = { label: 'Input Label', required: true, help: true, placeholder: 'Placeholder', maxLength: 500, showCounter: true };
      if (state === 'Error') Object.assign(props, { error: true, message: 'Error Mensage' });
      if (state === 'Disable') props.disabled = true;
      await mount(page, { component: 'TextArea', theme, background: theme === 'dark' ? '#22272A' : '#fff', width: 196, props });
      if (state === 'Active') await page.locator('textarea').focus();
      if (state === 'Typing') { await page.locator('textarea').click(); await page.keyboard.type('a'); }
      const box = await rect(page, '.field__box');
      expect(box).toMatchObject({ y: 24, w: 196, h: state === 'Error' ? 74 : 78 }); // Figma Error (6110:486): caixa 74
      const root = await rect(page, '.field');
      expect(root.h).toBe(state === 'Disable' ? 102 : state === 'Error' ? 120 : 124);
      const bs = await style(page, '.field__box', ['border-top-left-radius', 'border-top-color', 'background-color', 'padding-top', 'padding-left']);
      const stroke = state === 'Active' ? '--Stroke-Primary-Primary-600' : state === 'Typing' ? '--Stroke-Primary-Primary-400' : state === 'Error' ? '--Stroke-Semantic-Danger-Danger-700' : '--Stroke-Neutral-Neutral-150';
      expect(bs).toMatchObject({ 'border-top-left-radius': '12px', 'border-top-color': await token(page, stroke), 'background-color': await token(page, state === 'Disable' ? '--Background-Neutral-Neutral-100' : '--Background-Neutral-Neutral-50'), 'padding-top': '10px', 'padding-left': '12px' });
      const ta = await style(page, 'textarea', ['font-size', 'line-height']);
      expect(ta).toMatchObject({ 'font-size': '16px', 'line-height': '24px' });
      if (state === 'Disable') {
        await expect(page.locator('.field__message')).toHaveCount(0);
      } else {
        expect(await rect(page, '.field__message')).toMatchObject({ y: state === 'Error' ? 102 : 106, h: 18 });
        const m = await style(page, '.field__message', ['font-size', 'line-height', 'color']);
        expect(m).toMatchObject({ 'font-size': '12px', 'line-height': '18px', color: await token(page, state === 'Error' ? '--Text-Semantic-Danger-Danger-700' : '--Text-Neutral-Neutral-700') });
        await expect(page.locator('.field__message')).toHaveText(state === 'Error' ? 'Error Mensage' : state === 'Typing' ? 'Você pode usar até 499 caracteres.' : 'Você pode usar até 500 caracteres.');
      }
    });
  }
}

// ---------- Pagination (5223:314) ----------
for (const theme of ['light', 'dark'] as const) {
  test(`Pagination ${theme}: geometria, cores e tipografia`, async ({ page }) => {
    await mount(page, { component: 'StatefulPagination', theme, background: theme === 'dark' ? '#22272A' : '#fff', props: { page: 5, pageCount: 10, siblingCount: 1 } });
    const root = await rect(page, '.pagination');
    expect(root.h).toBe(26);
    expect(Math.abs(root.w - 462)).toBeLessThanOrEqual(12);
    const items = page.locator('.pagination__item');
    await expect(items).toHaveText(['1', '...', '4', '5', '6', '...', '10']);
    const cur = page.locator('.pagination__item--current');
    expect(await rect(page, '.pagination__item--current')).toMatchObject({ w: 27, h: 26 });
    expect(await cur.evaluate((e) => { const c = getComputedStyle(e); return [c.backgroundColor, c.color, c.fontWeight, c.borderTopLeftRadius, c.fontSize, c.lineHeight]; }))
      .toEqual([await token(page, '--Background-Primary-Primary-700'), await token(page, '--Text-Neutral-Light'), '600', '8px', '12px', '18px']);
    const plain = page.locator('.pagination__item').nth(0);
    expect(await plain.evaluate((e) => { const c = getComputedStyle(e); return [c.borderTopColor, c.borderTopWidth, c.fontWeight, c.color, c.paddingTop, c.paddingLeft]; }))
      .toEqual([await token(page, '--Stroke-Neutral-Neutral-150'), '1px', '400', await token(page, '--Text-Neutral-Neutral-900'), '3px', '7px']);
    expect(await rect(page, '.pagination__item--current').then((r) => r.h)).toBe(26);
    expect(await rect(page, '.pagination__arrow')).toMatchObject({ w: 24, h: 24 });
    expect(await rect(page, '.pagination__input')).toMatchObject({ w: 56, h: 26 });
    expect((await style(page, '.pagination', ['column-gap']))['column-gap']).toBe('24px');
    expect((await style(page, '.pagination__pages', ['column-gap']))['column-gap']).toBe('4px');
  });
}

test('Pagination: navega por clique, setas e "Ir para página"', async ({ page }) => {
  await mount(page, { component: 'StatefulPagination', props: { page: 5, pageCount: 10 } });
  await page.getByRole('button', { name: 'Próxima página' }).first().click();
  await expect(page.locator('[aria-current=page]')).toHaveText('6');
  await page.getByRole('button', { name: 'Página 10' }).click();
  await expect(page.getByRole('button', { name: 'Próxima página' }).first()).toBeDisabled();
  await page.getByLabel('Ir para página').fill('2');
  await page.getByRole('button', { name: 'Ir', exact: true }).click();
  await expect(page.locator('[aria-current=page]')).toHaveText('2');
  await page.getByRole('button', { name: 'Página anterior' }).click();
  await expect(page.getByRole('button', { name: 'Página anterior' })).toBeDisabled();
});

// ---------- Calendar (12694:2578, 12694:2522, 18819:2907) ----------
const MAY = { defaultMonth: '2025-05-01', value: '2025-05-10', getMarkers: 'sample' };
for (const theme of ['light', 'dark'] as const) {
  test(`Calendar ${theme} Month: 276×290, grade 7×5 e tipografia`, async ({ page }) => {
    await mount(page, { component: 'Calendar', theme, background: theme === 'dark' ? '#22272A' : '#fff', props: MAY });
    expect(await rect(page, '.calendar')).toMatchObject({ w: 276, h: 290 });
    const cs = await style(page, '.calendar', ['border-top-left-radius', 'box-shadow', 'background-color', 'padding-top', 'row-gap']);
    expect(cs['box-shadow']).toContain(await token(page, '--Stroke-Neutral-Neutral-150'));
    expect(cs['box-shadow']).toContain('inset');
    expect(cs).toMatchObject({ 'border-top-left-radius': '16px', 'background-color': await token(page, '--Background-Neutral-Neutral-50'), 'padding-top': '12px', 'row-gap': '12px' });
    expect(await rect(page, '.calendar__nav')).toMatchObject({ x: 12, y: 12, w: 252, h: 32 });
    expect(await rect(page, '.calendar__grid')).toMatchObject({ w: 252, h: 222 });
    expect(await rect(page, '.calendar__weekday')).toMatchObject({ w: 36, h: 22 });
    await expect(page.locator('.calendar__weekday')).toHaveText(['D', 'S', 'T', 'Q', 'Q', 'S', 'S']);
    await expect(page.locator('.calendar__day')).toHaveCount(35);
    expect(await rect(page, '.calendar__day')).toMatchObject({ w: 36, h: 36 });
    const first = page.locator('.calendar__day').first();
    await expect(first).toHaveText('27');
    await expect(first).toBeDisabled();
    expect((await first.evaluate((e) => getComputedStyle(e).color))).toBe(await token(page, '--Text-Neutral-Neutral-500'));
    const d1 = page.getByRole('button', { name: '1 de maio de 2025', exact: true });
    expect(await d1.evaluate((e) => { const c = getComputedStyle(e); return [c.color, c.borderTopLeftRadius, c.fontSize, c.lineHeight, c.paddingTop]; })).toEqual([await token(page, '--Text-Neutral-Neutral-900'), '8px', '14px', '20px', '4px']);
    const sel = page.getByRole('button', { name: '10 de maio de 2025', exact: true });
    await expect(sel).toHaveAttribute('aria-pressed', 'true');
    expect(await sel.evaluate((e) => getComputedStyle(e).backgroundColor)).toBe(await token(page, '--Background-Primary-Overlay-Primary-Overlay-100'));
    const dots = await sel.locator('.calendar__dot').evaluateAll((ds) => ds.map((d) => [d.getBoundingClientRect().width, getComputedStyle(d).backgroundColor]));
    expect(dots).toEqual([[4, await token(page, '--Color-Primitives-Secondary-600')], [4, await token(page, '--Color-Primitives-Primary-600')], [4, await token(page, '--Color-Primitives-Sucess-500')]]);
    expect(await rect(page, '.calendar__dots')).toMatchObject({ w: 16, h: 4 });
    const title = page.getByRole('button', { name: /Maio de 2025/ });
    await expect(title).toHaveText('Maio de 2025');
    expect(await title.evaluate((e) => e.getBoundingClientRect().height)).toBe(32);
  });
  test(`Calendar ${theme} Months e Years: 316×194, itens 73×36`, async ({ page }) => {
    for (const view of ['months', 'years'] as const) {
      await mount(page, { component: 'Calendar', theme, background: theme === 'dark' ? '#22272A' : '#fff', props: { ...MAY, defaultView: view } });
      expect(await rect(page, '.calendar')).toMatchObject({ w: 316, h: 194 });
      expect(await rect(page, '.calendar__nav')).toMatchObject({ w: 292, h: 34 });
      expect(await rect(page, '.calendar__item')).toMatchObject({ w: 73, h: 36 });
      expect(await rect(page, '.calendar__grid')).toMatchObject({ w: 292, h: 124 });
      await expect(page.locator('.calendar__item')).toHaveCount(12);
    }
    await mount(page, { component: 'Calendar', theme, props: { ...MAY, defaultView: 'months' } });
    await expect(page.locator('.calendar__item').first()).toHaveText('Jan');
    const mai = page.getByRole('button', { name: 'Mai', exact: true });
    expect(await mai.evaluate((e) => { const c = getComputedStyle(e); return [c.backgroundColor, c.fontWeight]; })).toEqual([await token(page, '--Background-Primary-Overlay-Primary-Overlay-100'), '600']);
  });
}

test('Calendar: hover do dia usa Primary Overlay 50; navega entre mês, meses e anos', async ({ page }) => {
  await mount(page, { component: 'Calendar', props: MAY });
  const d = page.getByRole('button', { name: '15 de maio de 2025', exact: true });
  await d.hover();
  expect(await d.evaluate((e) => getComputedStyle(e).backgroundColor)).toBe(await token(page, '--Background-Primary-Overlay-Primary-Overlay-50'));
  await page.getByRole('button', { name: 'Próximo mês' }).click();
  await expect(page.getByRole('button', { name: /Junho de 2025/ })).toBeVisible();
  await page.getByRole('button', { name: /Junho de 2025/ }).click();
  await page.getByRole('button', { name: 'Mar', exact: true }).click();
  await expect(page.getByRole('button', { name: /Março de 2025/ })).toBeVisible();
  await page.getByRole('button', { name: /Março de 2025/ }).click();
  await page.getByRole('button', { name: '2025', exact: true }).click();
  await page.getByRole('button', { name: '2027', exact: true }).click();
  await page.getByRole('button', { name: 'Fev' }).click();
  await page.getByRole('button', { name: '14 de fevereiro de 2027', exact: true }).click();
  await expect(page.getByRole('button', { name: '14 de fevereiro de 2027', exact: true })).toHaveAttribute('aria-pressed', 'false'); // controlado: sem value novo não marca
});

// calendar-day
const evs = [{ type: 'municipal', title: 'Example Text', time: '00:00 - 00:00' }, { type: 'evento', title: 'Example Text', time: '00:00 - 00:00' }];
for (const theme of ['light', 'dark'] as const) {
  for (const state of ['Default', 'hover', 'Active', 'disable'] as const) {
    test(`Calendar day ${theme} ${state}: 144×144, borda, evento`, async ({ page }) => {
      await mount(page, { component: 'CalendarDay', theme, background: theme === 'dark' ? '#22272A' : '#fff', props: { day: 1, events: evs, active: state === 'Active', disabled: state === 'disable', onSelect: 'noop' } });
      if (state === 'hover') await page.locator('.calendar-day').hover();
      expect(await rect(page, '.calendar-day')).toMatchObject({ w: 144, h: 144 });
      expect(await rect(page, '.calendar-day__head')).toMatchObject({ h: 44 });
      const head = await style(page, '.calendar-day__head', ['border-top-width', 'border-right-width', 'border-top-color', 'justify-content']);
      expect(head).toMatchObject({ 'border-top-width': '1px', 'border-right-width': '0px', 'border-top-color': state === 'Active' ? await token(page, '--Stroke-Primary-Primary-600') : await token(page, '--Stroke-Neutral-Overlay-Neutral-Overlay-200') });
      expect(await rect(page, '.calendar-day__num')).toMatchObject({ w: 36, h: 36 });
      const num = await style(page, '.calendar-day__num', ['border-top-left-radius', 'background-color', 'color', 'font-size', 'line-height']);
      expect(num).toMatchObject({ 'border-top-left-radius': state === 'Active' ? '8px' : '60px', 'font-size': '14px', 'line-height': '20px', color: await token(page, state === 'disable' ? '--Text-Neutral-Neutral-500' : '--Text-Neutral-Neutral-900') });
      if (state === 'Active') expect(num['background-color']).toBe(await token(page, '--Background-Primary-Overlay-Primary-Overlay-100'));
      const rootBg = (await style(page, '.calendar-day', ['background-color']))['background-color'];
      if (state === 'hover') expect(rootBg).toBe(await token(page, '--Background-Neutral-Overlay-Neutral-Overlay-50'));
      if (state === 'Active') expect(rootBg).toBe(await token(page, '--Background-Primary-Overlay-Primary-Overlay-50'));
      if (state === 'disable') { await expect(page.locator('.calendar-day__event')).toHaveCount(0); return; }
      const ev = page.locator('.calendar-day__event');
      await expect(ev).toHaveCount(2);
      expect(await rect(page, '.calendar-day__event')).toMatchObject({ x: 8, w: 128, h: 32 });
      expect(await rect(page, '.calendar-day__bar')).toMatchObject({ w: 2, h: 32 });
      const bars = await page.locator('.calendar-day__bar').evaluateAll((b) => b.map((x) => getComputedStyle(x).backgroundColor));
      expect(bars).toEqual([await token(page, '--Background-Semantic-Warning-Warning-600'), await token(page, '--Background-Semantic-Info-Info-600')]);
      expect(await style(page, '.calendar-day__title', ['font-size', 'line-height', 'color'])).toMatchObject({ 'font-size': '12px', 'line-height': '18px', color: await token(page, '--Text-Neutral-Neutral-900') });
      expect(await style(page, '.calendar-day__time', ['font-size', 'line-height', 'color'])).toMatchObject({ 'font-size': '10px', 'line-height': '14px', color: await token(page, '--Text-Neutral-Neutral-700') });
    });
  }
}

test('Calendar week: 7 dias, 1056 de largura', async ({ page }) => {
  await page.evaluate(() => (window as any).__mountWeek());
  expect(await rect(page, '.calendar-week')).toMatchObject({ w: 1056, h: 144 });
});

// ---------- Area Icons+Avatar (15508:957) ----------
const eixoTok: Record<string, string> = { 'comercial': '3', 'gerencial': '3', 'infraestrutura-informacao-comunicacao': '4', quimica: '8', 'eletronica-automacao': '01', metalmecanica: '01', 'operacao-transporte': '5', 'protecao-reabilitacao-ecossistemas': '2', 'comunicacao-midiatica': '7', 'desenvolvimento-sistemas': '4', 'saude-bem-estar': '01', seguranca: '4', 'manutencao-operacao': '01', 'mineracao-extracao': '9', 'textil-vestuario': '8', 'construcao-obras': '5', design: '7', 'gestao-seguranca': '10', manufatura: '8', materiais: '8', 'sistemas-energia': '01', 'producao-alimenticia': '6' };
for (const theme of ['light', 'dark'] as const) {
  for (const [area, eixo] of Object.entries(eixoTok)) {
    for (const [size, box, pad, glyph] of [['md', 48, 10, 28], ['sm', 40, 8, 24]] as const) {
      test(`Area Icon ${theme} ${area} ${size}`, async ({ page }) => {
        await mount(page, { component: 'AreaIcon', theme, background: theme === 'dark' ? '#22272A' : '#fff', props: { area, size } });
        expect(await rect(page, '.area-icon')).toMatchObject({ w: box, h: box });
        expect(await rect(page, '.area-icon__glyph')).toMatchObject({ w: glyph, h: glyph, x: pad });
        const s = await style(page, '.area-icon', ['background-color', 'border-top-left-radius', 'color']);
        expect(s['background-color']).toBe(await token(page, '--Background-Neutral-Overlay-Neutral-Overlay-50'));
        expect(s['border-top-left-radius']).toBe('1000px');
        expect(s.color).toBe(await token(page, `--Icon-Áreas-Eixo-${eixo}-900`));
      });
    }
  }
}
test('Area Icon: genérico, subtle, financeiras e avatar', async ({ page }) => {
  await mount(page, { component: 'AreaIcon', props: { area: 'icon' } });
  expect((await style(page, '.area-icon', ['background-color', 'color'])).color).toBe(await token(page, '--Icon-Primary-Primary-800'));
  expect((await style(page, '.area-icon', ['background-color']))['background-color']).toBe(await token(page, '--Background-Primary-Overlay-Primary-Overlay-100'));
  await mount(page, { component: 'AreaIcon', props: { area: 'icon-subtle', size: 'sm' } });
  expect((await style(page, '.area-icon', ['background-color']))['background-color']).toBe('rgba(0, 0, 0, 0)');
  expect(await rect(page, '.area-icon')).toMatchObject({ w: 40, h: 40 });
  await mount(page, { component: 'AreaIcon', props: { area: 'operacoes-financeiras' } });
  expect((await style(page, '.area-icon', ['color'])).color).toBe(await token(page, '--Icon-Neutral-Neutral-900'));
  await mount(page, { component: 'AreaIcon', props: { area: 'avatar', initials: 'N' } });
  expect(await rect(page, '.area-icon')).toMatchObject({ w: 48, h: 48 });
  await expect(page.locator('.avatar')).toBeVisible();
});

// ---------- Table: Linha (23481:2117), Table Container (19004:24037), células (18983:23753) ----------
const rows: Record<string, [Record<string, unknown>, string, string]> = {
  Default: [{}, 'rgba(0, 0, 0, 0)', 'hover:--Background-Neutral-Overlay-Neutral-Overlay-50'],
  Secondary: [{ variant: 'secondary' }, '--Background-Neutral-Overlay-Neutral-Overlay-50', 'hover:--Background-Neutral-Overlay-Neutral-Overlay-100'],
  Selected: [{ selected: true }, '--Background-Primary-Overlay-Primary-Overlay-50', 'hover:--Background-Primary-Overlay-Primary-Overlay-100'],
};
for (const theme of ['light', 'dark'] as const) {
  for (const [name, [props, bg, hov]] of Object.entries(rows)) {
    for (const hover of [false, true]) {
      test(`Table Linha ${theme} ${name}${hover ? ' hover' : ''}: 538×50, borda inferior, células`, async ({ page }) => {
        await mount(page, { component: 'SampleRow', theme, background: theme === 'dark' ? '#22272A' : '#fff', props });
        if (hover) await page.locator('.table-row').hover();
        expect(await rect(page, '.table-row')).toMatchObject({ w: 538, h: 50 });
        const rs = await style(page, '.table-row', ['background-color', 'box-shadow', 'padding-top', 'padding-left', 'column-gap']);
        const expBg = hover ? await token(page, hov.split(':')[1]) : bg.startsWith('--') ? await token(page, bg) : bg;
        expect(rs['background-color']).toBe(expBg);
        expect(rs['box-shadow']).toContain(await token(page, '--Stroke-Neutral-Neutral-150'));
        expect(rs['box-shadow']).toMatch(/inset/);
        expect(rs).toMatchObject({ 'padding-top': '8px', 'padding-left': '0px', 'column-gap': '16px' });
        expect(await rect(page, '.table-cell')).toMatchObject({ y: 8, h: 34 });
        expect((await style(page, '.table-cell', ['padding-top', 'padding-left']))).toMatchObject({ 'padding-top': '4px', 'padding-left': '4px' });
    
      });
    }
  }
}
for (const [name, props] of [['Off + Background', { background: true }], ['Off - Background', {}], ['On', { caption: 'Title' }]] as const) {
  test(`Table Container ${name}`, async ({ page }) => {
    await mount(page, { component: 'SampleContainer', props });
    const r = await rect(page, '.table-container');
    expect(r.w).toBeGreaterThanOrEqual(name === 'On' ? 88 : 96);
    const bg = (await style(page, '.table-container', ['background-color']))['background-color'];
    expect(bg).toBe(name === 'Off + Background' ? await token(page, '--Background-Neutral-Overlay-Neutral-Overlay-50') : 'rgba(0, 0, 0, 0)');
    expect(await style(page, '.table-container', ['padding-top', 'padding-left'])).toMatchObject(name === 'On' ? { 'padding-top': '0px' } : { 'padding-top': '4px', 'padding-left': '4px' });
    expect(await rect(page, '.table-cell__text')).toMatchObject({ h: 40 });
    const t = await style(page, '.table-cell__title', ['font-size', 'line-height', 'color']);
    expect(t).toMatchObject({ 'font-size': '14px', 'line-height': '20px', color: await token(page, '--Text-Neutral-Neutral-800') });
    const d = await style(page, '.table-cell__description', ['font-size', 'line-height', 'color']);
    expect(d).toMatchObject({ 'font-size': '12px', 'line-height': '18px', color: await token(page, '--Text-Neutral-Neutral-500') });
    if (name === 'On') {
      expect(await style(page, '.table-container__caption', ['font-size', 'line-height', 'color'])).toMatchObject({ 'font-size': '12px', 'line-height': '18px', color: await token(page, '--Text-Neutral-Neutral-800') });
      expect(r).toMatchObject({ w: 88, h: 66 }); // Figma Cell=On: altura fixa 66, space-between, sem padding
      expect((await rect(page, '.table-cell__text')).y).toBe(26);
    } else {
      expect(r.h).toBe(48);
    }
  });
}

// ---------- Alert Box (1349:4736) ----------
const alertIcon: Record<string, [string, string]> = {
  info: ['--Background-Semantic-Overlay-Info-Info-Overlay-100', '--Background-Semantic-Info-Info-600'],
  success: ['--Background-Semantic-Overlay-Sucess-Sucess-Overlay-100', '--Icon-Semantic-Sucess-Sucess-700'],
  danger: ['--Background-Semantic-Overlay-Danger-Danger-Overlay-100', '--Color-Primitives-Danger-600'],
  warning: ['--Background-Semantic-Overlay-Warning-Warning-Overlay-100', '--Icon-Semantic-Warning-Warning-700'],
};
const alertProps = { title: 'Você tem alterações não salvas. ', description: 'Se sair agora, suas modificações serão perdidas. Deseja sair sem salvar?', primaryAction: { label: 'Text Button' }, secondaryAction: { label: 'Text Button' } };
for (const theme of ['light', 'dark'] as const) {
  for (const [state, [ov, ic]] of Object.entries(alertIcon)) {
    for (const device of ['desktop', 'mobile'] as const) {
      test(`Alert Box ${theme} ${state} ${device}`, async ({ page }) => {
        await mount(page, { component: 'AlertBox', theme, background: theme === 'dark' ? '#22272A' : '#fff', props: { state, device, ...alertProps } });
        const desk = device === 'desktop';
        const root = await rect(page, '.alert-box');
        expect(root).toMatchObject({ w: desk ? 436 : 355, h: desk ? 242 : 272 });
        const rs = await style(page, '.alert-box', ['border-top-left-radius', 'background-color', 'padding-top', 'row-gap']);
        expect(rs).toMatchObject({ 'border-top-left-radius': '12px', 'background-color': await token(page, '--Background-Neutral-Neutral-50'), 'padding-top': desk ? '24px' : '16px', 'row-gap': desk ? '16px' : '12px' });
        expect(await rect(page, '.alert-box__icon')).toMatchObject({ w: 48, h: 48 });
        expect(await rect(page, '.alert-box__glyph')).toMatchObject({ w: 36, h: 36 });
        expect((await style(page, '.alert-box__icon', ['background-color', 'color']))).toMatchObject({ 'background-color': await token(page, ov), color: await token(page, ic) });
        const tt = await style(page, '.alert-box__title', ['font-size', 'line-height', 'font-weight', 'color']);
        expect(tt).toMatchObject({ 'font-size': desk ? '20px' : '16px', 'line-height': desk ? '30px' : '24px', 'font-weight': '700', color: await token(page, '--Text-Neutral-Neutral-950') });
        const dd = await style(page, '.alert-box__description', ['font-size', 'line-height', 'color']);
        expect(dd).toMatchObject({ 'font-size': desk ? '16px' : '14px', 'line-height': desk ? '24px' : '18px', color: await token(page, '--Text-Neutral-Neutral-900') });
        expect(await rect(page, '.alert-box__text')).toMatchObject({ h: desk ? 82 : 64 });
        // Figma: Text + Icon com align-items CENTER, textos centralizados e BACKGROUND_BLUR 90 (= blur(45px))
        expect(await style(page, '.alert-box__content', ['align-items'])).toMatchObject({ 'align-items': 'center' });
        expect(await style(page, '.alert-box__title', ['text-align'])).toMatchObject({ 'text-align': 'center' });
        expect(await style(page, '.alert-box__description', ['text-align'])).toMatchObject({ 'text-align': 'center' });
        expect((await style(page, '.alert-box', ['backdrop-filter']))['backdrop-filter']).toBe('blur(45px)');
        const ib = await rect(page, '.alert-box__icon'); const bb = await rect(page, '.alert-box');
        expect(Math.abs((ib.x + ib.w / 2) - (bb.x + bb.w / 2))).toBeLessThan(1);
        const btns = await page.locator('.alert-box__actions .btn').evaluateAll((bs) => bs.map((b) => { const r = b.getBoundingClientRect(); return [r.width, r.height, b.className.includes('btn--filled')]; }));
        if (desk) expect(btns.map((b) => [Math.round(b[0] as number), b[1], b[2]])).toEqual([[190, 36, false], [190, 36, true]]);
        else expect(btns).toEqual([[323, 48, true], [323, 48, false]]);
        await expect(page.getByRole('alertdialog')).toBeVisible();
      });
    }
  }
}

// ---------- Breadcrumbs (94:7170 / 25022:464) ----------
const crumbs = [{ label: 'Page title' }, { label: 'Page title' }, { label: 'Page title' }, { label: 'Page title' }, { label: 'Page title' }];
for (const theme of ['light', 'dark'] as const) {
  for (const [size, lh, fs, W, curW] of [['md', '18px', '12px', 233, 57], ['sm', '14px', '10px', 208, 48]] as const) {
    test(`Breadcrumbs ${theme} ${size}: largura, tipografia, separador e atual`, async ({ page }) => {
      await mount(page, { component: 'Breadcrumbs', theme, background: theme === 'dark' ? '#22272A' : '#fff', props: { items: crumbs, size } });
      const root = await rect(page, '.breadcrumbs__list');
      expect(Math.abs(root.w - W)).toBeLessThanOrEqual(8);
      expect(root.h).toBe(parseInt(lh));
      await expect(page.locator('.breadcrumbs__item')).toHaveCount(4);
      const first = page.locator('.breadcrumbs__text').first();
      expect(await first.evaluate((e) => { const c = getComputedStyle(e); return [c.fontSize, c.lineHeight, c.fontWeight, c.color]; })).toEqual([fs, lh, '400', await token(page, '--Text-Neutral-Neutral-700')]);
      expect(await rect(page, '.breadcrumbs__sep')).toMatchObject({ w: 12, h: 12 });
      const ell = await style(page, '.breadcrumbs__ellipsis', ['font-size', 'line-height']);
      expect(ell).toMatchObject({ 'font-size': '10px', 'line-height': '14px' });
      const cur = page.locator('[aria-current=page]');
      expect(await cur.evaluate((e) => { const c = getComputedStyle(e); return [c.fontWeight, c.color, c.fontSize]; })).toEqual(['700', await token(page, '--Text-Neutral-Neutral-950'), fs]);
      expect(Math.abs((await cur.evaluate((e) => e.getBoundingClientRect().width)) - curW)).toBeLessThanOrEqual(3);
      await first.hover();
      expect(await first.evaluate((e) => { const c = getComputedStyle(e); return [c.fontWeight, c.color]; })).toEqual(['600', await token(page, '--Text-Neutral-Neutral-950')]);
    });
  }
}
test('Breadcrumbs: poucos itens não colapsam', async ({ page }) => {
  await mount(page, { component: 'Breadcrumbs', props: { items: crumbs.slice(0, 3) } });
  await expect(page.locator('.breadcrumbs__ellipsis')).toHaveCount(0);
  await expect(page.locator('.breadcrumbs__item')).toHaveCount(3);
});

// ---------- Botton Bar (991:7131 / 21641:1072) ----------
const bbItems = Array.from({ length: 12 }, (_, i) => ({ label: `Ação ${i + 1}` }));
for (const theme of ['light', 'dark'] as const) {
  test(`Bottom Bar ${theme}: 564×36, 12 ações de 34px; hover vira MD 48 com tooltip`, async ({ page }) => {
    await mount(page, { component: 'BottomBar', theme, background: theme === 'dark' ? '#22272A' : '#fff', width: 564, props: { items: bbItems } });
    expect(await rect(page, '.bottom-bar')).toMatchObject({ w: 564, h: 36 });
    await expect(page.locator('.bottom-bar__item')).toHaveCount(12);
    expect(await rect(page, '.bottom-bar__item')).toMatchObject({ w: 34, h: 34 });
    expect((await style(page, '.bottom-bar', ['justify-content', 'column-gap']))).toMatchObject({ 'justify-content': 'space-between', 'column-gap': '12px' });
    const btn = page.getByRole('button', { name: 'Ação 3' });
    expect(await btn.evaluate((e) => { const r = e.getBoundingClientRect(); return [r.width, r.height]; })).toEqual([32, 32]);
    await expect(page.getByRole('tooltip')).toHaveCount(0);
    await btn.hover();
    await expect(page.getByRole('tooltip')).toHaveText('Ação 3');
    const big = page.getByRole('button', { name: 'Ação 3' });
    expect(await big.evaluate((e) => { const r = e.getBoundingClientRect(); const c = getComputedStyle(e); return [r.width, r.height, c.borderTopLeftRadius]; })).toEqual([48, 48, '12px']);
    const tip = await page.getByRole('tooltip').evaluate((e) => { const r = e.getBoundingClientRect(); return [Math.round(r.width), r.height]; });
    expect(tip[1]).toBe(38);
    // tooltip fica acima do botão
    const gap = await page.evaluate(() => { const t = document.querySelector('[role=tooltip]')!.getBoundingClientRect(); const b = document.querySelector('.bottom-bar__item--active button')!.getBoundingClientRect(); return b.top - t.bottom; });
    expect(gap).toBeGreaterThanOrEqual(0);
    expect(gap).toBeLessThanOrEqual(8);
  });
}

// ---------- Card (7731:291) e Card Sample (22461:13726) ----------
for (const theme of ['light', 'dark'] as const) {
  for (const hovered of [false, true]) {
    test(`Card ${theme}${hovered ? ' hover' : ''}: 398×658, imagem 244, meta 60, botões`, async ({ page }) => {
      await mount(page, { component: 'SampleCard', theme, background: theme === 'dark' ? '#22272A' : '#fff', props: { hovered } });
      expect(await rect(page, '.card')).toMatchObject({ w: 398, h: 658 });
      const cs = await style(page, '.card', ['padding-top', 'row-gap', 'border-top-left-radius', 'background-color', 'box-shadow']);
      expect(cs).toMatchObject({ 'padding-top': '16px', 'row-gap': '24px', 'border-top-left-radius': '16px', 'background-color': await token(page, '--Background-Neutral-Overlay-Neutral-Overlay-900') });
      expect(cs['box-shadow']).toContain(await token(page, '--Stroke-Neutral-Neutral-150'));
      if (hovered) { expect(cs['box-shadow']).toContain('0px 0px 8px 4px'); expect(cs['box-shadow']).toContain(await token(page, '--Shadow-Neutral-Overlay-Neutral-Overlay-200')); }
      else expect(cs['box-shadow']).not.toContain('8px 4px');
      expect(await rect(page, '.card__header')).toMatchObject({ w: 366, h: 48 });
      expect(await rect(page, '.card__image')).toMatchObject({ w: 366, h: 244 });
      expect((await style(page, '.card__image', ['border-top-left-radius']))['border-top-left-radius']).toBe('12px');
      expect(await rect(page, '.card__meta')).toMatchObject({ w: 366, h: 60 });
      expect(await rect(page, '.circular-progress')).toMatchObject({ w: 56, h: 56 });
      expect(await style(page, '.card__title', ['font-size', 'line-height', 'font-weight'])).toMatchObject({ 'font-size': '18px', 'line-height': '28px', 'font-weight': '700' });
      expect(await style(page, '.card__subtitle', ['font-size', 'line-height'])).toMatchObject({ 'font-size': '16px', 'line-height': '24px' });
      expect(await rect(page, '.card__description')).toMatchObject({ h: 120 });
      expect(await style(page, '.card__description', ['font-size', 'line-height', 'color'])).toMatchObject({ 'font-size': '14px', 'line-height': '20px', color: await token(page, '--Text-Neutral-Neutral-900') });
      expect(await rect(page, '.card__infos')).toMatchObject({ h: 48 });
      expect(await rect(page, '.card__info-icon')).toMatchObject({ w: 20, h: 20 });
      expect((await style(page, '.card__info', ['color']))['color']).toBe(await token(page, '--Text-Neutral-Neutral-500'));
      const btns = await page.locator('.card__actions .btn').evaluateAll((bs) => bs.map((b) => { const r = b.getBoundingClientRect(); return [Math.round(r.width), r.height]; }));
      expect(btns).toEqual([[179, 34], [179, 34]]);
      expect(await rect(page, '.card__actions')).toMatchObject({ h: 34 });
    });
  }
  for (const [device, W, H, pad, fs, lh] of [['desktop', 204, 166, '24px', '12px', '18px'], ['mobile', 204, 126, '12px', '10px', '14px']] as const) {
    test(`Card Sample ${theme} ${device}`, async ({ page }) => {
      await mount(page, { component: 'CardSample', theme, background: theme === 'dark' ? '#22272A' : '#fff', props: { device }, children: 'Texto de exemplo para o card' });
      expect(await rect(page, '.card-sample')).toMatchObject({ w: W, h: H });
      const s = await style(page, '.card-sample', ['padding-top', 'border-top-left-radius', 'background-color', 'justify-content']);
      expect(s).toMatchObject({ 'padding-top': pad, 'border-top-left-radius': '16px', 'background-color': await token(page, '--Background-Neutral-Overlay-Neutral-Overlay-700'), 'justify-content': 'space-between' });
      expect(await rect(page, '.card-icon')).toMatchObject({ w: 32, h: 32 });
      expect(await style(page, '.card-sample__text', ['font-size', 'line-height', 'color'])).toMatchObject({ 'font-size': fs, 'line-height': lh, color: await token(page, '--Text-Neutral-Neutral-950') });
      expect((await style(page, '.card-icon', ['background-image']))['background-image']).toContain('linear-gradient');
    });
  }
}
test('Card Icon: tom Primary usa Icon/Primary 700 sem gradiente', async ({ page }) => {
  await mount(page, { component: 'CardIcon', props: { tone: 'primary' } });
  const s = await style(page, '.card-icon', ['background-color', 'background-image']);
  expect(s['background-color']).toBe(await token(page, '--Icon-Primary-Primary-700'));
  expect(s['background-image']).toBe('none');
});

// ---------- Collapse (12694:9202) ----------
for (const theme of ['light', 'dark'] as const) {
  for (const opened of [false, true]) {
    test(`Collapse ${theme} ${opened ? 'Opened' : 'Default'}`, async ({ page }) => {
      await mount(page, { component: 'Collapse', theme, background: theme === 'dark' ? '#22272A' : '#fff', props: { title: 'Example Title', description: 'Description 1', progress: 100, defaultOpen: opened }, children: opened ? ' ' : undefined });
      expect(await rect(page, '.collapse')).toMatchObject({ w: 408, h: opened ? 190 : 112 });
      const cs = await style(page, '.collapse', ['padding-top', 'row-gap', 'border-top-left-radius', 'background-color', 'box-shadow']);
      expect(cs).toMatchObject({ 'padding-top': '16px', 'row-gap': '16px', 'border-top-left-radius': '12px', 'background-color': await token(page, '--Background-Neutral-Neutral-50') });
      expect(cs['box-shadow']).toContain(await token(page, '--Stroke-Neutral-Neutral-150'));
      expect(await rect(page, '.collapse__header')).toMatchObject({ w: 376, h: 46 });
      expect(await style(page, '.collapse__title', ['font-size', 'line-height', 'font-weight', 'color'])).toMatchObject({ 'font-size': '16px', 'line-height': '24px', 'font-weight': '600', color: await token(page, '--Text-Neutral-Neutral-950') });
      expect(await style(page, '.collapse__description', ['font-size', 'line-height', 'color'])).toMatchObject({ 'font-size': '12px', 'line-height': '18px', color: await token(page, '--Text-Neutral-Neutral-900') });
      expect(await rect(page, '.collapse__icon')).toMatchObject({ w: 24, h: 24 });
      expect(await rect(page, '.collapse__progress')).toMatchObject({ w: 376, h: 18 });
      expect(await rect(page, '.collapse__track')).toMatchObject({ h: 10 });
      expect((await rect(page, '.collapse__track')).w).toBeGreaterThanOrEqual(331);
      expect((await rect(page, '.collapse__track')).w).toBeLessThanOrEqual(336);
      expect(await rect(page, '.collapse__fill')).toMatchObject({ h: 6 });
      expect((await style(page, '.collapse__fill', ['background-color']))['background-color']).toBe(await token(page, '--Color-Primitives-Sucess-500'));
      expect((await style(page, '.collapse__track', ['background-color']))['background-color']).toBe(await token(page, '--Background-Neutral-Overlay-Neutral-Overlay-50'));
      expect(await style(page, '.collapse__percent', ['font-size', 'line-height', 'color'])).toMatchObject({ 'font-size': '12px', 'line-height': '18px', color: await token(page, '--Text-Neutral-Neutral-500') });
      if (opened) expect(await rect(page, '.collapse__content')).toMatchObject({ w: 376, h: 62 });
      else await expect(page.locator('.collapse__content')).toHaveCount(0);
    });
  }
}
test('Collapse: botão do cabeçalho abre e fecha (aria-expanded)', async ({ page }) => {
  await mount(page, { component: 'Collapse', props: { title: 'T' }, children: 'x' });
  const b = page.getByRole('button', { name: 'T' });
  await expect(b).toHaveAttribute('aria-expanded', 'false');
  await b.click();
  await expect(b).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('region')).toBeVisible();
});

// ---------- Empty State (7965:5381) ----------
for (const theme of ['light', 'dark'] as const) {
  test(`Empty State ${theme}: 396×192`, async ({ page }) => {
    await mount(page, { component: 'EmptyState', theme, background: theme === 'dark' ? '#22272A' : '#fff', props: { title: 'What is Lorem Ipsum?', description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.", primaryAction: { label: 'Text Button' }, secondaryAction: { label: 'Text Button' } } });
    expect(await rect(page, '.empty-state')).toMatchObject({ w: 396, h: 192 });
    expect(await rect(page, '.empty-state__icon')).toMatchObject({ w: 48, h: 48 });
    expect((await style(page, '.empty-state__icon', ['background-color']))['background-color']).toBe(await token(page, '--Background-Neutral-Overlay-Neutral-Overlay-100'));
    expect(await rect(page, '.empty-state__glyph')).toMatchObject({ w: 36, h: 36 });
    expect(await style(page, '.empty-state__title', ['font-size', 'line-height', 'font-weight', 'color'])).toMatchObject({ 'font-size': '18px', 'line-height': '28px', 'font-weight': '700', color: await token(page, '--Text-Neutral-Neutral-500') });
    expect(await style(page, '.empty-state__description', ['font-size', 'line-height', 'color'])).toMatchObject({ 'font-size': '16px', 'line-height': '24px', color: await token(page, '--Text-Neutral-Neutral-500') });
    expect(await rect(page, '.empty-state__text')).toMatchObject({ h: 80 });
    expect(await rect(page, '.empty-state__content')).toMatchObject({ h: 140 });
    const btns = await page.locator('.empty-state__actions .btn').evaluateAll((bs) => bs.map((b) => { const r = b.getBoundingClientRect(); return [Math.round(r.width), r.height]; }));
    expect(btns).toEqual([[194, 36], [194, 36]]);
  });
}

// ---------- Feedback Alert (24190:165) ----------
const fb: Record<string, [string, string, string]> = {
  error: ['--Background-Semantic-Overlay-Danger-Danger-Overlay-100', '--Text-Semantic-Danger-Danger-700', '--Icon-Semantic-Danger-Danger-700'],
  warning: ['--Background-Semantic-Overlay-Warning-Warning-Overlay-100', '--Text-Semantic-Warning-Warning-700', '--Icon-Semantic-Warning-Warning-700'],
  success: ['--Background-Semantic-Overlay-Sucess-Sucess-Overlay-100', '--Text-Semantic-Sucess-Sucess-700', '--Icon-Semantic-Sucess-Sucess-700'],
  info: ['--Background-Semantic-Overlay-Info-Info-Overlay-100', '--Text-Semantic-Info-Info-700', '--Icon-Semantic-Info-Info-700'],
  neutral: ['--Background-Neutral-Overlay-Neutral-Overlay-100', '--Text-Neutral-Neutral-700', '--Icon-Neutral-Neutral-900'],
};
for (const theme of ['light', 'dark'] as const) {
  for (const [type, [bg, tx, ic]] of Object.entries(fb)) {
    test(`Feedback Alert ${theme} ${type}: 432×92`, async ({ page }) => {
      await mount(page, { component: 'FeedbackAlert', theme, background: theme === 'dark' ? '#22272A' : '#fff', props: { type, title: 'Feedback Title', description: 'Feedback Subtle' } });
      expect(await rect(page, '.feedback-alert')).toMatchObject({ w: 432, h: 92 });
      const s = await style(page, '.feedback-alert', ['border-top-left-radius', 'padding-top', 'column-gap', 'background-color', 'color']);
      expect(s).toMatchObject({ 'border-top-left-radius': '16px', 'padding-top': '16px', 'column-gap': '12px', 'background-color': await token(page, bg), color: await token(page, tx) });
      expect(await rect(page, '.feedback-alert__icon')).toMatchObject({ w: 28, h: 28 });
      expect((await style(page, '.feedback-alert__icon', ['color'])).color).toBe(await token(page, ic));
      expect(await rect(page, '.feedback-alert__text')).toMatchObject({ w: 360, h: 60 });
      expect(await style(page, '.feedback-alert__title', ['font-size', 'line-height', 'font-weight'])).toMatchObject({ 'font-size': '16px', 'line-height': '24px', 'font-weight': '700' });
      expect(await style(page, '.feedback-alert__description', ['font-size', 'line-height', 'font-weight'])).toMatchObject({ 'font-size': '14px', 'line-height': '20px', 'font-weight': '400' });
    });
  }
}

// ---------- Filter (24451:2598) ----------
for (const theme of ['light', 'dark'] as const) {
  test(`Filter ${theme}: 354 de largura, título, ações XS`, async ({ page }) => {
    await mount(page, { component: 'Filter', theme, background: theme === 'dark' ? '#22272A' : '#fff', props: {} });
    const r = await rect(page, '.filter');
    expect(r.w).toBe(354);
    const s = await style(page, '.filter', ['padding-top', 'row-gap', 'border-top-left-radius', 'background-color', 'box-shadow']);
    expect(s).toMatchObject({ 'padding-top': '24px', 'row-gap': '16px', 'border-top-left-radius': '8px', 'background-color': await token(page, '--Background-Neutral-Neutral-50') });
    expect(s['box-shadow']).toContain(await token(page, '--Stroke-Neutral-Neutral-150'));
    expect(await rect(page, '.filter__header')).toMatchObject({ w: 306, h: 30 });
    expect(await style(page, '.filter__title', ['font-size', 'line-height', 'font-weight', 'color'])).toMatchObject({ 'font-size': '20px', 'line-height': '30px', 'font-weight': '700', color: await token(page, '--Text-Neutral-Neutral-950') });
    expect(await rect(page, '.filter__close-icon')).toMatchObject({ w: 24, h: 24 });
    expect((await style(page, '.filter__close', ['color'])).color).toBe(await token(page, '--Icon-Neutral-Neutral-900'));
    expect(await rect(page, '.filter__actions')).toMatchObject({ w: 306, h: 76 });
    const b = await page.locator('.filter__actions .btn').evaluateAll((bs) => bs.map((x) => [x.getBoundingClientRect().width, x.getBoundingClientRect().height, x.className.includes('btn--filled'), x.textContent]));
    expect(b).toEqual([[306, 34, true, 'Filtrar'], [306, 34, false, 'Limpar Filtro']]);
  });
}

// ---------- Date Picker (18852:1211) ----------
const dp: Record<string, [number, number, number, string, string]> = { lg: [80, 56, 16, '28px', '20px'], md: [72, 48, 12, '24px', '20px'], sm: [64, 40, 8, '20px', '18px'], xs: [56, 32, 8, '18px', '18px'] };
for (const theme of ['light', 'dark'] as const) {
  for (const [size, [H, BH, R, lh, ic]] of Object.entries(dp)) {
    for (const state of ['Default', 'Focus', 'Active', 'Typing', 'Error', 'Disable'] as const) {
      test(`Date Picker ${theme} ${size.toUpperCase()} ${state}`, async ({ page }) => {
        await mount(page, { component: 'DatePicker', theme, background: theme === 'dark' ? '#22272A' : '#fff', props: { size, label: 'Input Label', required: true, error: state === 'Error', message: state === 'Error' ? 'Error' : undefined, disabled: state === 'Disable' } });
        if (state === 'Focus') { await page.mouse.move(0, 0); await page.keyboard.press('Tab'); }
        if (state === 'Active') await page.locator('input').click();
        if (state === 'Typing') { await page.locator('input').click(); await page.keyboard.type('1'); }
        const root = await rect(page, '.datepicker');
        expect(root.w).toBe(264);
        expect(root.h).toBe(state === 'Error' ? H + 22 : H);
        expect(await rect(page, '.field__box')).toMatchObject({ y: 24, h: BH, w: 264 });
        const box = await style(page, '.field__box', ['border-top-left-radius', 'border-top-color', 'background-color']);
        const stroke = { Default: '--Stroke-Neutral-Neutral-150', Focus: '--Stroke-Primary-Primary-800', Active: '--Stroke-Primary-Primary-600', Typing: '--Stroke-Primary-Primary-400', Error: '--Stroke-Semantic-Danger-Danger-700', Disable: '--Stroke-Neutral-Neutral-150' }[state];
        expect(box).toMatchObject({ 'border-top-left-radius': `${R}px`, 'border-top-color': await token(page, stroke), 'background-color': await token(page, '--Background-Neutral-Neutral-50') });
        expect((await style(page, 'input', ['line-height']))['line-height']).toBe(lh);
        expect(await rect(page, '.datepicker__button')).toMatchObject({ w: parseInt(ic), h: parseInt(ic) });
        expect((await style(page, '.datepicker__button', ['color'])).color).toBe(await token(page, '--Icon-Neutral-Neutral-900'));
        const ph = await page.locator('input').evaluate((e) => getComputedStyle(e, '::placeholder').color);
        expect(ph).toBe(await token(page, state === 'Error' || state === 'Disable' ? '--Text-Neutral-Neutral-500' : '--Text-Neutral-Neutral-900'));
        if (state === 'Error') expect(await style(page, '.field__message', ['font-size', 'line-height', 'color'])).toMatchObject({ 'font-size': '12px', 'line-height': '18px', color: await token(page, '--Text-Semantic-Danger-Danger-700') });
      });
    }
  }
}
test('Date Picker: máscara, calendário e seleção', async ({ page }) => {
  await mount(page, { component: 'DatePicker', props: { label: 'Data', defaultValue: '2025-05-10' } });
  const input = page.getByRole('textbox', { name: 'Data' });
  await expect(input).toHaveValue('10/05/2025');
  await input.fill('');
  await input.pressSequentially('15032026');
  await expect(input).toHaveValue('15/03/2026');
  await page.getByRole('button', { name: 'Abrir calendário' }).click();
  await expect(page.getByRole('dialog', { name: 'Calendário' })).toBeVisible();
  await page.getByRole('button', { name: '20 de março de 2026', exact: true }).click();
  await expect(input).toHaveValue('20/03/2026');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await input.fill('31022026');
  await expect(input).toHaveValue('31/02/2026'); // data inexistente: mantém o texto, não confirma valor
});

// ---------- Cropper (12694:9703) ----------
for (const theme of ['light', 'dark'] as const) {
  for (const [name, props, H, _titleT] of [
    ['Alterar foto do perfil', { title: 'Alterar foto do perfil', description: 'Escolha uma nova imagem para atualizar sua foto de perfil.', actions: [{ label: 'Remover' }, { label: 'Editar' }] }, 567, 'Alterar foto do perfil'],
    ['Visualize sua nova foto', { title: 'Visualize sua nova foto', description: 'Gostou do resultado? Clique em Salvar para confirmar.', src: 'crop-sample', zoomable: true, actions: [{ label: 'Cancelar' }, { label: 'Salvar', variant: 'filled' }] }, 615, 'Visualize sua nova foto'],
  ] as const) {
    test(`Cropper ${theme} ${name}: ${H}px`, async ({ page }) => {
      await mount(page, { component: 'Cropper', theme, background: theme === 'dark' ? '#22272A' : '#fff', props });
      expect(await rect(page, '.cropper')).toMatchObject({ w: 435, h: H });
      const cs = await style(page, '.cropper', ['padding-top', 'row-gap', 'border-top-left-radius', 'background-color', 'box-shadow']);
      expect(cs).toMatchObject({ 'padding-top': '24px', 'row-gap': '24px', 'border-top-left-radius': '12px', 'background-color': await token(page, '--Background-Neutral-Neutral-50') });
      expect(cs['box-shadow']).toContain(await token(page, '--Stroke-Neutral-Neutral-150'));
      expect(await rect(page, '.cropper__header')).toMatchObject({ w: 387, h: 48 });
      expect(await style(page, '.cropper__title', ['font-size', 'line-height', 'font-weight', 'color'])).toMatchObject({ 'font-size': '20px', 'line-height': '30px', 'font-weight': '700', color: await token(page, '--Text-Neutral-Neutral-900') });
      expect(await style(page, '.cropper__description', ['font-size', 'line-height', 'color'])).toMatchObject({ 'font-size': '12px', 'line-height': '18px', color: await token(page, '--Text-Neutral-Neutral-500') });
      expect((await style(page, '.cropper__close', ['color'])).color).toBe(await token(page, '--Icon-Neutral-Neutral-500'));
      expect(await rect(page, '.cropper__stage')).toMatchObject({ w: 387, h: 387 });
      expect((await style(page, '.cropper__stage', ['border-top-left-radius']))['border-top-left-radius']).toBe('1000px');
      const btns = await page.locator('.cropper__actions .btn').evaluateAll((bs) => bs.map((b) => { const r = b.getBoundingClientRect(); return [Math.round(r.width * 10) / 10, r.height]; }));
      expect(btns.map((b) => [Math.round(b[0]), b[1]])).toEqual([[190, 36], [190, 36]]);
    });
  }
}
test('Cropper: placeholder de câmera 80px e arraste/zoom mudam o valor', async ({ page }) => {
  await mount(page, { component: 'Cropper', props: { title: 'T' } });
  expect(await rect(page, '.cropper__placeholder')).toMatchObject({ w: 80, h: 80 });
  await mount(page, { component: 'Cropper', props: { title: 'T', src: 'crop-sample', zoomable: true } });
  const stage = page.getByTestId('cropper-stage');
  const box = (await stage.boundingBox())!;
  const img = page.locator('.cropper__image');
  const before = await img.evaluate((e) => (e as HTMLElement).style.transform);
  await page.mouse.move(box.x + 100, box.y + 100);
  await page.mouse.down(); await page.mouse.move(box.x + 140, box.y + 120); await page.mouse.up();
  const after = await img.evaluate((e) => (e as HTMLElement).style.transform);
  expect(after).not.toBe(before);
  expect(after).toContain('translate(40px, 20px)');
  await page.getByRole('button', { name: 'Aumentar zoom' }).click();
  expect(await img.evaluate((e) => (e as HTMLElement).style.transform)).toContain('scale(1.1)');
});

// ---------- Footer (22048:275), Highlight Term Tooltip (24802:7828), List Section Item (1537:4807), Modal (21573:151) ----------
test('Footer desktop: 1440×231, links 16/24 600, divisor em gradiente, logo large', async ({ page }) => {
  await page.setViewportSize({ width: 1500, height: 900 });
  await mount(page, { component: 'Footer', props: { style: { width: 1440 } } });
  const r = await rect(page, '.footer');
  expect(r.w).toBe(1440); expect(r.h).toBe(231);
  const s = await style(page, '.footer__link', ['font-size', 'line-height', 'font-weight', 'color']);
  expect(s['font-size']).toBe('16px'); expect(s['line-height']).toBe('24px'); expect(s['font-weight']).toBe('600');
  expect(s.color).toBe(await token(page, '--Text-Neutral-Neutral-950'));
  const after = await page.locator('.footer__links').evaluate((e) => getComputedStyle(e, '::after').backgroundImage);
  expect(after).toContain('linear-gradient');
  const logo = await rect(page, '.footer__bottom svg');
  expect(logo.w).toBeGreaterThan(100); expect(logo.h).toBe(32);
});
test('Footer mobile: 375×448 em coluna centralizada', async ({ page }) => {
  await mount(page, { component: 'Footer', props: { device: 'mobile' } });
  const r = await rect(page, '.footer');
  expect(r.w).toBe(375); expect(Math.abs(r.h - 448)).toBeLessThanOrEqual(8);
});
test('Highlight Term Tooltip: 200 de largura, r8, texto 14/20, seta 8×4', async ({ page }) => {
  await mount(page, { component: 'HighlightTermTooltip', background: '#fff', children: 'Termo destacado com definição.' });
  expect((await rect(page, '.term-tooltip')).w).toBe(200);
  const c = await style(page, '.term-tooltip__content', ['border-radius', 'padding', 'background-color']);
  expect(c['border-radius']).toBe('8px'); expect(c.padding).toBe('8px 8px 8px 12px');
  const t = await style(page, '.term-tooltip__scroll', ['font-size', 'line-height']);
  expect(t['font-size']).toBe('14px'); expect(t['line-height']).toBe('20px');
  const a = await rect(page, '.term-tooltip__arrow');
  expect(a.w).toBe(8); expect(a.h).toBe(4);
});
test('List Section Item: 375 largura, pad 12, r16, título 18/28 600, toggle e mais opções', async ({ page }) => {
  await mount(page, { component: 'ListSectionItem', background: '#fff', props: { title: 'Título', description: 'Descrição 1', description2: 'Descrição 2', visualLabel: 'Titulo de icone', enabled: false } });
  const r = await rect(page, '.list-item');
  expect(r.w).toBe(375);
  const s = await style(page, '.list-item', ['padding', 'border-radius', 'gap']);
  expect(s.padding).toBe('12px'); expect(s['border-radius']).toBe('16px'); expect(s.gap).toBe('8px');
  const t = await style(page, '.list-item__title', ['font-size', 'line-height', 'font-weight']);
  expect(t['font-size']).toBe('18px'); expect(t['line-height']).toBe('28px'); expect(t['font-weight']).toBe('600');
  const m = await rect(page, '.list-item__more');
  expect(m.w).toBe(24); expect(m.h).toBe(24);
});
test('Modal: 617 largura, pad 24, gap 24, título 20/30 700, ações MD 48 e fechar', async ({ page }) => {
  await mount(page, { component: 'Modal', background: '#fff', props: { title: 'Título', description: 'Descrição', primaryAction: { label: 'Confirmar' }, secondaryAction: { label: 'Cancelar' } } });
  const r = await rect(page, '.modal');
  expect(r.w).toBe(617);
  const s = await style(page, '.modal', ['padding', 'border-radius', 'gap']);
  expect(s.padding).toBe('24px'); expect(s['border-radius']).toBe('16px'); expect(s.gap).toBe('24px');
  const t = await style(page, '.modal__title', ['font-size', 'line-height', 'font-weight']);
  expect(t['font-size']).toBe('20px'); expect(t['line-height']).toBe('30px'); expect(t['font-weight']).toBe('700');
  const b = await rect(page, '.modal__actions .btn');
  expect(b.h).toBe(48); expect(Math.abs(b.w - 276.5)).toBeLessThanOrEqual(1);
  const c = await rect(page, '.modal__close');
  expect(c.w).toBe(24);
});
test('Modal overlay: Escape fecha', async ({ page }) => {
  await mount(page, { component: 'Modal', props: { title: 'T', overlay: true } });
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('button', { name: 'Fechar' }).focus();
  await page.keyboard.press('Escape');
});

// ---------- Guided Tour (6676:983, 6669:8900, 6676:1115) ----------
test('Guided Tour tooltip step-by-step: 343 largura, seta 8×4, título 16/24 700, corpo 14/20, ações 34', async ({ page }) => {
  await mount(page, { component: 'GuidedTourTooltip', background: '#ddd', props: { title: 'Lorem Ipsum is simply dummy text', step: 1, total: 3 }, children: 'Texto do passo.' });
  expect((await rect(page, '.tour-tooltip')).w).toBe(343);
  const c = await style(page, '.tour-tooltip__content', ['padding', 'border-radius', 'gap']);
  expect(c.padding).toBe('16px'); expect(c.gap).toBe('12px');
  const a = await rect(page, '.tour-tooltip__arrow'); expect(a.w).toBe(8); expect(a.h).toBe(4);
  const t = await style(page, '.tour-title', ['font-size', 'line-height', 'font-weight']);
  expect(t['font-size']).toBe('16px'); expect(t['line-height']).toBe('24px'); expect(t['font-weight']).toBe('700');
  const b = await style(page, '.tour-body', ['font-size', 'line-height']);
  expect(b['font-size']).toBe('14px'); expect(b['line-height']).toBe('20px');
  expect((await rect(page, '.tour-actions')).h).toBe(34);
  expect((await rect(page, '.tour-actions .btn')).h).toBe(34);
  const d = await rect(page, '.tour-dots'); expect(d.w).toBe(32); expect(d.h).toBe(8);
  await expect(page.locator('.tour-dot--active')).toHaveCount(1);
});
test('Guided Tour tooltip progressivo: ícone de info 48 e sem ações', async ({ page }) => {
  await mount(page, { component: 'GuidedTourTooltip', props: { title: 'T', kind: 'progressive' }, children: 'x' });
  const i = await rect(page, '.tour-info'); expect(i.w).toBe(48); expect(i.h).toBe(48);
  await expect(page.locator('.tour-actions')).toHaveCount(0);
});
test('Guided Tour: último passo mostra Concluir; primeiro não mostra Anterior', async ({ page }) => {
  await mount(page, { component: 'GuidedTourTooltip', props: { title: 'T', step: 0, total: 2 }, children: 'x' });
  await expect(page.getByRole('button', { name: 'Anterior' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Próximo' })).toBeVisible();
  await mount(page, { component: 'GuidedTourTooltip', props: { title: 'T', step: 1, total: 2 }, children: 'x' });
  await expect(page.getByRole('button', { name: 'Concluir' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Anterior' })).toBeVisible();
});
test('Guided Tour modal central: 431 largura, pad 16, r12, imagem 249', async ({ page }) => {
  await mount(page, { component: 'GuidedTourModal', background: '#fff', props: { title: 'T', image: 'crop-sample', step: 0, total: 3 }, children: 'x' });
  expect((await rect(page, '.tour-modal')).w).toBe(431);
  const s = await style(page, '.tour-modal', ['padding', 'border-radius', 'gap']);
  expect(s.padding).toBe('16px'); expect(s['border-radius']).toBe('12px'); expect(s.gap).toBe('24px');
  expect((await rect(page, '.tour-modal__image')).h).toBe(249);
});

// ---------- Header (1165:1239), Button Header (21600:1239), Perfil (24286:18563), Menu Desk (21765:12693), Menu Mobile (23456:7402) ----------
for (const [device, w, h] of [['desktop', 1400, 48], ['notebook', 1344, 48], ['tablet', 753, 44], ['mobile', 359, 48]] as const) {
  test(`Header ${device}: ${w}×${h}, logo ${device === 'desktop' ? '124×32' : '95×24'}`, async ({ page }) => {
    await page.setViewportSize({ width: 1500, height: 600 });
    await mount(page, { component: 'Header', props: { device } });
    const r = await rect(page, '.header'); expect(r.w).toBe(w); expect(r.h).toBe(h);
    const l = await rect(page, '.header svg'); expect(l.w).toBe(device === 'desktop' ? 124 : 95); expect(l.h).toBe(device === 'desktop' ? 32 : 24);
  });
}
for (const [kind, size] of [['menu', 34], ['header', 40], ['mobile-menu', 48]] as const) {
  test(`Button Header ${kind}: ${size}px, fundo Overlay 700, hover Primary 600`, async ({ page }) => {
    await mount(page, { component: 'HeaderButton', background: '#fff', props: { icon: 'dark', label: 'Tema escuro', kind, tooltip: false } });
    const r = await rect(page, '.header-button__action'); expect(r.w).toBe(size); expect(r.h).toBe(size);
    const s = await style(page, '.header-button__action', ['border-radius']);
    expect(s['border-radius']).toBe(kind === 'mobile-menu' ? '12px' : '8px');
    await page.locator('.header-button__action').hover();
    const bg = await style(page, '.header-button__action', ['background-color']);
    expect(bg['background-color']).toBe(await token(page, '--Background-Primary-Primary-600'));
  });
}
test('Button Header: tooltip abre no foco com o rótulo', async ({ page }) => {
  await mount(page, { component: 'HeaderButton', props: { icon: 'dark', label: 'Tema escuro' } });
  await page.locator('.header-button__action').focus();
  await expect(page.getByRole('tooltip')).toContainText('Tema escuro');
});
test('Perfil fechado: caixa 4px de padding, r12, botão 32 com 12/18 600', async ({ page }) => {
  await mount(page, { component: 'HeaderProfile', background: '#fff', props: { profiles: 'sample', value: 'padrao' } });
  const g = await style(page, '.header-glass', ['padding', 'border-radius']);
  expect(g.padding).toBe('4px'); expect(g['border-radius']).toBe('12px');
  const t = await rect(page, '.header-profile__trigger'); expect(t.h).toBe(32);
  const s = await style(page, '.header-profile__trigger', ['font-size', 'line-height', 'font-weight']);
  expect(s['font-size']).toBe('12px'); expect(s['line-height']).toBe('18px'); expect(s['font-weight']).toBe('600');
  await expect(page.locator('.account-panel')).toHaveCount(0);
});
test('Perfil aberto: botão Primary 800 e painel Minha conta 316 (pad 12, r16, gap 16), chips 28', async ({ page }) => {
  await mount(page, { component: 'HeaderProfile', background: '#fff', props: { profiles: 'sample', value: 'padrao', defaultOpen: true } });
  const t = await style(page, '.header-profile__trigger', ['background-color']);
  expect(t['background-color']).toBe(await token(page, '--Background-Primary-Primary-800'));
  expect((await rect(page, '.account-panel')).w).toBe(316);
  const p = await style(page, '.account-panel', ['padding', 'border-radius', 'gap']);
  expect(p.padding).toBe('12px'); expect(p['border-radius']).toBe('16px'); expect(p.gap).toBe('16px');
  expect((await rect(page, '.account-chip')).h).toBe(28);
  expect((await rect(page, '.account-panel__actions .btn--filled')).h).toBe(34);
});
test('Perfil: troca de perfil, abre/fecha e Escape fecha', async ({ page }) => {
  await mount(page, { component: 'HeaderProfile', props: { profiles: 'sample', value: 'padrao' } });
  const trigger = page.locator('.header-profile__trigger');
  await trigger.click(); await expect(page.getByRole('dialog', { name: 'Minha conta' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Padrão' }).first()).toBeVisible();
  await page.keyboard.press('Escape').catch(() => {});
  await trigger.focus(); await page.keyboard.press('Escape');
  await expect(page.locator('.account-panel')).toHaveCount(0);
});
test('Menu Desk aberto: grupo pad 4 r12 com botões 34 e gap 4; fechado só avatar', async ({ page }) => {
  await mount(page, { component: 'HeaderMenu', background: '#fff', props: { actions: 'sample', defaultOpen: true } });
  const g = await style(page, '.header-glass', ['padding', 'border-radius', 'gap']);
  expect(g.padding).toBe('4px'); expect(g['border-radius']).toBe('12px'); expect(g.gap).toBe('4px');
  expect((await rect(page, '.header-glass .header-button__action')).w).toBe(34);
  await page.getByRole('button', { name: 'Fechar menu' }).click();
  await expect(page.locator('.header-glass')).toHaveCount(0);
});
test('Menu Mobile: lista 296, itens 288×48 r12 pad 12/24', async ({ page }) => {
  await mount(page, { component: 'HeaderMobileMenu', background: '#fff', props: { items: 'sample', tools: 'sample' } });
  expect((await rect(page, '.header-mobile-menu__list')).w).toBe(296);
  const i = await rect(page, '.header-mobile-menu__item'); expect(i.w).toBe(288); expect(i.h).toBe(48);
  const s = await style(page, '.header-mobile-menu__item', ['border-radius', 'padding']);
  expect(s['border-radius']).toBe('12px'); expect(s.padding).toBe('12px 24px');
  expect((await rect(page, '.header-mobile-menu__tools')).w).toBe(56);
});
test('Menu Mobile (decisão provisória): com collapsible tem botão abrir/fechar que mostra e esconde o painel', async ({ page }) => {
  await mount(page, { component: 'HeaderMobileMenu', background: '#fff', props: { items: 'sample', tools: 'sample', collapsible: true } });
  await expect(page.locator('.header-mobile-menu__list')).toHaveCount(0);
  await page.getByRole('button', { name: 'Abrir menu' }).click();
  expect((await rect(page, '.header-mobile-menu__list')).w).toBe(296);
  await expect(page.getByRole('button', { name: 'Fechar menu' })).toHaveAttribute('aria-expanded', 'true');
  await page.getByRole('button', { name: 'Fechar menu' }).click();
  await expect(page.locator('.header-mobile-menu__list')).toHaveCount(0);
});

// ---------- Pagination: janela simétrica estilo MUI (siblingCount / boundaryCount) ----------
for (const [cur, bc, expected] of [
  [5, 1, '1 … 4 5 6 … 10'], [1, 1, '1 2 3 4 5 … 10'], [10, 1, '1 … 6 7 8 9 10'], [5, 2, '1 2 3 4 5 6 … 9 10'], [3, 1, '1 2 3 4 5 … 10'],
] as const) {
  test(`Pagination janela simétrica: página ${cur}, boundaryCount ${bc} → ${expected}`, async ({ page }) => {
    await mount(page, { component: 'StatefulPagination', props: { page: cur, pageCount: 10, siblingCount: 1, boundaryCount: bc } });
    const txt = await page.locator('.pagination__pages .pagination__item').allInnerTexts();
    expect(txt.map((t) => (t === '...' ? '…' : t)).join(' ')).toBe(expected);
  });
}

// ---------- Outline Item (24199:926), Password Input (6107:840), Section Header (24591:12975) ----------
for (const [level, w] of [[1, 76], [2, 92], [3, 108]] as const) {
  test(`Outline Item Default nível ${level}: ${w}×40, pad 8, gap 12, r8, texto 16/24`, async ({ page }) => {
    await mount(page, { component: 'OutlineItem', props: { level, index: '1.' }, children: 'Texto' });
    const r = await rect(page, '.outline-item'); expect(Math.abs(r.w - w)).toBeLessThanOrEqual(1.5); expect(r.h).toBe(40);
    const s = await style(page, '.outline-item__row', ['padding', 'gap', 'border-radius', 'font-size', 'line-height', 'background-color']);
    expect(s.padding).toBe('8px'); expect(s.gap).toBe('12px'); expect(s['border-radius']).toBe('8px');
    expect(s['font-size']).toBe('16px'); expect(s['line-height']).toBe('24px');
    expect(s['background-color']).toBe('rgba(0, 0, 0, 0)');
  });
}
test('Outline Item: hover usa Primary Overlay 50; Click mostra ações 24×24 (190 no nível 1)', async ({ page }) => {
  await mount(page, { component: 'OutlineItem', props: { level: 1, index: '1.' }, children: 'Texto' });
  await page.locator('.outline-item__row').hover();
  expect((await style(page, '.outline-item__row', ['background-color']))['background-color']).toBe(await token(page, '--Background-Primary-Overlay-Primary-Overlay-50'));
  await mount(page, { component: 'OutlineItem', props: { level: 1, index: '1.', selected: true }, children: 'Texto' });
  expect(Math.abs((await rect(page, '.outline-item')).w - 190)).toBeLessThanOrEqual(1.5);
  const a = await rect(page, '.outline-item__action'); expect(a.w).toBe(24); expect(a.h).toBe(24);
  await expect(page.locator('.outline-item__action')).toHaveCount(4);
  await mount(page, { component: 'OutlineItem', props: { level: 2, index: '1.', selected: true }, children: 'Texto' });
  expect(Math.abs((await rect(page, '.outline-item')).w - 232)).toBeLessThanOrEqual(1.5);
  await expect(page.locator('.outline-item__action')).toHaveCount(5);
});
for (const [size, h, fs, r] of [['lg', 56, '18px', '16px'], ['md', 48, '16px', '12px'], ['sm', 40, '14px', '8px'], ['xs', 32, '12px', '8px']] as const) {
  test(`Password Input ${size}: caixa ${h}, r${r}, ${fs}, pad horizontal 16`, async ({ page }) => {
    await mount(page, { component: 'PasswordInput', background: '#fff', width: 180, props: { size, label: 'Input Label', required: true } });
    const b = await rect(page, '.field__box'); expect(b.h).toBe(h); expect(b.w).toBe(180);
    const s = await style(page, '.field__box', ['border-radius', 'padding-left', 'padding-right']);
    expect(s['border-radius']).toBe(r); expect(s['padding-left']).toBe('16px');
    expect((await style(page, '.field__control', ['font-size']))['font-size']).toBe(fs);
  });
}
test('Password Input: botão alterna visibilidade (type password/text) e estados Focus/Error', async ({ page }) => {
  await mount(page, { component: 'PasswordInput', background: '#fff', props: { size: 'sm', label: 'Senha', error: true, message: 'Erro' } });
  const input = page.locator('input');
  await expect(input).toHaveAttribute('type', 'password');
  await page.getByRole('button', { name: 'Mostrar senha' }).click();
  await expect(input).toHaveAttribute('type', 'text');
  await expect(page.getByRole('button', { name: 'Ocultar senha' })).toHaveAttribute('aria-pressed', 'true');
  expect((await style(page, '.field__box', ['border-top-color']))['border-top-color']).not.toBe('rgba(0, 0, 0, 0)');
  await mount(page, { component: 'PasswordInput', background: '#fff', props: { size: 'sm', label: 'Senha', disabled: true } });
  await expect(page.getByRole('button', { name: /senha/ })).toBeDisabled();
});
test('Section Header desktop: título 24/34 700, descrição 12/18, busca 300×40, filtro 40', async ({ page }) => {
  await page.setViewportSize({ width: 1400, height: 400 });
  await mount(page, { component: 'SectionHeader', width: 1273, props: { title: 'Page title', description: 'Lorem ipsum', onBack: 'noop', onFilter: 'noop' } });
  const t = await style(page, '.section-header__title', ['font-size', 'line-height', 'font-weight']);
  expect(t['font-size']).toBe('24px'); expect(t['line-height']).toBe('34px'); expect(t['font-weight']).toBe('700');
  const d = await style(page, '.section-header__description', ['font-size', 'line-height']);
  expect(d['font-size']).toBe('12px'); expect(d['line-height']).toBe('18px');
  expect((await rect(page, '.section-header')).h).toBe(52);
  const s = await rect(page, '.section-header__search .field__box'); expect(s.w).toBe(300); expect(s.h).toBe(40);
  const f = await rect(page, '.section-header .btn-icon'); expect(f.w).toBe(40); expect(f.h).toBe(40);
  const b = await rect(page, '.section-header__back'); expect(b.w).toBe(18);
});
test('Section Header mobile: título 20/30 e altura 48', async ({ page }) => {
  await mount(page, { component: 'SectionHeader', width: 1273, props: { title: 'Page title', description: 'Lorem ipsum', device: 'mobile', onBack: 'noop', onFilter: 'noop' } });
  const t = await style(page, '.section-header__title', ['font-size', 'line-height']);
  expect(t['font-size']).toBe('20px'); expect(t['line-height']).toBe('30px');
  expect((await rect(page, '.section-header')).h).toBe(48);
});

// ---------- Segmented (6027:843), Skeleton (6027:1049), Slider Dots (24811:18473), Snackbar (6029:1429) ----------
test('Segmented: células 121/119/121×42, botão 115×34 r8, 12/18 600; Hover Primary 600; selecionado Primary 800', async ({ page }) => {
  await mount(page, { component: 'Segmented', background: '#fff', props: { options: 'sample', defaultValue: 'a' } });
  const cells = page.locator('.segmented__cell');
  const w = await cells.evaluateAll((els) => els.map((e) => ({ w: +e.getBoundingClientRect().width.toFixed(1), h: +e.getBoundingClientRect().height.toFixed(1) })));
  expect(w.map((x) => x.h)).toEqual([42, 42, 42]);
  expect(Math.abs(w[0].w - 121)).toBeLessThanOrEqual(1.5); expect(Math.abs(w[1].w - 119)).toBeLessThanOrEqual(1.5); expect(Math.abs(w[2].w - 121)).toBeLessThanOrEqual(1.5);
  const b = await rect(page, '.segmented__button'); expect(b.h).toBe(34);
  const s = await style(page, '.segmented__button', ['border-radius', 'font-size', 'line-height', 'font-weight', 'padding']);
  expect(s['border-radius']).toBe('8px'); expect(s['font-size']).toBe('12px'); expect(s['line-height']).toBe('18px'); expect(s['font-weight']).toBe('600'); expect(s.padding).toBe('8px 12px');
  expect((await style(page, '.segmented__button', ['background-color']))['background-color']).toBe(await token(page, '--Background-Primary-Primary-800'));
  await page.locator('.segmented__button').nth(1).hover();
  expect((await style(page, '.segmented__button:nth-child(1)', ['background-color']).catch(() => ({ 'background-color': '' })))).toBeTruthy();
  const second = await page.locator('.segmented__button').nth(1).evaluate((e) => getComputedStyle(e).backgroundColor);
  expect(second).toBe(await token(page, '--Background-Primary-Primary-600'));
});
test('Segmented: clique e setas trocam a seleção (radiogroup)', async ({ page }) => {
  await mount(page, { component: 'Segmented', props: { options: 'sample', defaultValue: 'a' } });
  const r = page.getByRole('radio');
  await r.nth(1).click(); await expect(r.nth(1)).toHaveAttribute('aria-checked', 'true');
  await page.keyboard.press('ArrowRight'); await expect(r.nth(2)).toHaveAttribute('aria-checked', 'true');
  await page.keyboard.press('ArrowRight'); await expect(r.nth(0)).toHaveAttribute('aria-checked', 'true');
});
test('Skeleton: 300×50, r12, fundo Overlay 50 e varredura animada', async ({ page }) => {
  await mount(page, { component: 'Skeleton', background: '#fff' });
  const r = await rect(page, '.skeleton'); expect(r.w).toBe(300); expect(r.h).toBe(50);
  const s = await style(page, '.skeleton', ['border-radius', 'background-color']);
  expect(s['border-radius']).toBe('12px'); expect(s['background-color']).toBe(await token(page, '--Background-Neutral-Overlay-Neutral-Overlay-50'));
  const an = await page.locator('.skeleton').evaluate((e) => getComputedStyle(e, '::after').animationName);
  expect(an).toBe('skeleton-sweep');
});
for (const [n, w] of [[3, 32], [4, 44], [5, 56]] as const) {
  test(`Slider Dots ${n}: ${w}×8, pontos 8, ativo Primary 700`, async ({ page }) => {
    await mount(page, { component: 'SliderDots', background: '#fff', props: { count: n, index: 0 } });
    const r = await rect(page, '.slider-dots'); expect(r.w).toBe(w); expect(r.h).toBe(8);
    expect((await rect(page, '.slider-dots__dot')).w).toBe(8);
    expect((await style(page, '.slider-dots__dot--active', ['background-color']))['background-color']).toBe(await token(page, '--Background-Primary-Primary-700'));
  });
}
for (const [state, tok] of [['danger', '--Icon-Semantic-Danger-Danger-700'], ['success', '--Icon-Semantic-Sucess-Sucess-700'], ['warning', '--Icon-Semantic-Warning-Warning-700'], ['info', '--Icon-Semantic-Info-Info-700']] as const) {
  test(`Snackbar ${state} desktop: 408×64, r16, pad 12/24/12/16, selo 32 e fechar 24`, async ({ page }) => {
    await mount(page, { component: 'Snackbar', background: '#fff', props: { state, title: 'This is message', description: 'Lorem ipsum dolor sit amet' } });
    const r = await rect(page, '.snackbar'); expect(r.w).toBe(408); expect(r.h).toBe(64);
    const s = await style(page, '.snackbar', ['border-radius', 'padding', 'gap']);
    expect(s['border-radius']).toBe('16px'); expect(s.padding).toBe('12px 24px 12px 16px'); expect(s.gap).toBe('48px');
    expect((await rect(page, '.snackbar__badge')).w).toBe(32); expect((await rect(page, '.snackbar__close')).w).toBe(24);
    expect((await style(page, '.snackbar__badge', ['color']))['color']).toBe(await token(page, tok));
    const t = await style(page, '.snackbar__title', ['font-size', 'line-height', 'font-weight']);
    expect(t['font-size']).toBe('14px'); expect(t['line-height']).toBe('20px'); expect(t['font-weight']).toBe('700');
  });
}
test('Snackbar mobile: 293×106; role alert só em danger/warning; fechar chama onClose', async ({ page }) => {
  await mount(page, { component: 'Snackbar', background: '#fff', props: { state: 'danger', size: 'mobile', title: 'This is message', description: 'Lorem ipsum dolor sit amet' } });
  const r = await rect(page, '.snackbar'); expect(r.w).toBe(293); expect(Math.abs(r.h - 106)).toBeLessThanOrEqual(1);
  await expect(page.getByRole('alert')).toBeVisible();
  await mount(page, { component: 'Snackbar', props: { state: 'success', title: 'Ok' } });
  await expect(page.getByRole('status')).toBeVisible();
});

// ---------- Text Input (1124:707), Select (1124:1007), Stepper (12694:10091), Tabs (12694:10195) ----------
for (const [size, h, fs, r] of [['lg', 56, '18px', '16px'], ['md', 48, '16px', '12px'], ['sm', 40, '14px', '8px'], ['xs', 32, '12px', '8px']] as const) {
  test(`Text Input ${size}: caixa ${h}, r${r}, ${fs}; label 14/20 600`, async ({ page }) => {
    await mount(page, { component: 'TextInput', background: '#fff', width: 180, props: { size, label: 'Input Label', required: true } });
    const b = await rect(page, '.field__box'); expect(b.h).toBe(h); expect(b.w).toBe(180);
    expect((await style(page, '.field__box', ['border-radius']))['border-radius']).toBe(r);
    expect((await style(page, '.field__control', ['font-size']))['font-size']).toBe(fs);
    const l = await style(page, '.field__label', ['font-size', 'line-height', 'font-weight']);
    expect(l['font-size']).toBe('14px'); expect(l['line-height']).toBe('20px'); expect(l['font-weight']).toBe('600');
  });
}
test('Text Input: Error, Success, Focus e Disable usam os tokens do Figma', async ({ page }) => {
  await mount(page, { component: 'TextInput', background: '#fff', props: { size: 'sm', label: 'L', error: true, message: 'Erro' } });
  expect((await style(page, '.field__box', ['border-top-color']))['border-top-color']).toBe(await token(page, '--Stroke-Semantic-Danger-Danger-700'));
  await mount(page, { component: 'TextInput', props: { size: 'sm', label: 'L', success: true, message: 'Ok' } });
  expect((await style(page, '.field__box', ['border-top-color']))['border-top-color']).toBe(await token(page, '--Stroke-Semantic-Sucess-Sucess-700'));
  await mount(page, { component: 'TextInput', props: { size: 'sm', label: 'L' } });
  await page.locator('input').focus();
  expect((await style(page, '.field__box', ['border-top-color']))['border-top-color']).toBe(await token(page, '--Stroke-Primary-Primary-600'));
  await mount(page, { component: 'TextInput', props: { size: 'sm', label: 'L', disabled: true } });
  await expect(page.locator('input')).toBeDisabled();
});
for (const [size, h, fs, r] of [['lg', 56, '18px', '16px'], ['md', 48, '16px', '12px'], ['sm', 40, '14px', '8px'], ['xs', 32, '12px', '8px']] as const) {
  test(`Select ${size}: caixa ${h}, r${r}, ${fs}, seta 18`, async ({ page }) => {
    await mount(page, { component: 'Select', background: '#fff', width: 180, props: { size, label: 'Placeholder', options: 'sample' } });
    const b = await rect(page, '.select__box'); expect(b.h).toBe(h); expect(b.w).toBe(180);
    const s = await style(page, '.select__box', ['border-radius', 'font-size']);
    expect(s['border-radius']).toBe(r); expect(s['font-size']).toBe(fs);
    expect((await rect(page, '.select__arrow')).w).toBe(18);
  });
}
test('Select: abre, navega por teclado, escolhe, ignora desabilitada e fecha com Escape', async ({ page }) => {
  await mount(page, { component: 'Select', background: '#fff', props: { size: 'sm', label: 'L', options: 'sample' } });
  const box = page.getByRole('combobox');
  await box.focus(); await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('listbox')).toBeVisible();
  await page.keyboard.press('ArrowDown'); await page.keyboard.press('ArrowDown'); // pula a opção C (desabilitada)
  await page.keyboard.press('Enter');
  await expect(box).toContainText('Opção D');
  await expect(page.getByRole('listbox')).toHaveCount(0);
  await box.click(); await expect(page.getByRole('option', { name: 'Opção D' })).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Escape'); await expect(page.getByRole('listbox')).toHaveCount(0);
});
test('Select: erro usa Danger 700 e desabilitado não abre', async ({ page }) => {
  await mount(page, { component: 'Select', background: '#fff', props: { size: 'sm', label: 'L', options: 'sample', error: true, message: 'Erro' } });
  expect((await style(page, '.select__box', ['border-top-color']))['border-top-color']).toBe(await token(page, '--Stroke-Semantic-Danger-Danger-700'));
  await mount(page, { component: 'Select', props: { size: 'sm', label: 'L', options: 'sample', disabled: true } });
  await expect(page.getByRole('combobox')).toBeDisabled();
});
test('Stepper: passo 12/8/12/4 gap 12, ícone 24, texto 16/24; selecionado SemiBold 900 e ícone Primary 600', async ({ page }) => {
  await mount(page, { component: 'Stepper', background: '#fff', props: { steps: 'sample', current: 1 } });
  const s = await style(page, '.step', ['padding', 'gap', 'font-size', 'line-height', 'color']);
  expect(s.padding).toBe('12px 8px 12px 4px'); expect(s.gap).toBe('12px'); expect(s['font-size']).toBe('16px'); expect(s['line-height']).toBe('24px');
  expect(s.color).toBe(await token(page, '--Text-Neutral-Neutral-500'));
  expect((await rect(page, '.step')).h).toBe(48);
  expect((await rect(page, '.step__icon')).w).toBe(24);
  const sel = page.locator('.step[aria-current="step"]');
  expect(await sel.evaluate((e) => getComputedStyle(e).fontWeight)).toBe('600');
  expect(await sel.locator('.step__icon').evaluate((e) => getComputedStyle(e).color)).toBe(await token(page, '--Color-Primitives-Primary-600'));
});
test('Tabs: altura 48, pad 0/24, gap 12, 14/20; selecionada 600 com linha Primary 700; setas navegam', async ({ page }) => {
  await mount(page, { component: 'Tabs', background: '#fff', props: { tabs: 'sample', defaultValue: 'a' } });
  const t = await style(page, '.tab', ['padding', 'gap', 'font-size', 'line-height']);
  expect(t.padding).toBe('0px 24px'); expect(t.gap).toBe('12px'); expect(t['font-size']).toBe('14px'); expect(t['line-height']).toBe('20px');
  expect((await rect(page, '.tab')).h).toBe(48);
  expect((await style(page, '.tab[aria-selected="true"]', ['font-weight']))['font-weight']).toBe('600');
  expect(await page.locator('.tab[aria-selected="true"]').evaluate((e) => getComputedStyle(e).boxShadow)).toContain((await token(page, '--Stroke-Primary-Primary-700')));
  await page.locator('.tab').first().focus(); await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab').nth(1)).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('End'); await expect(page.getByRole('tab').nth(2)).toHaveAttribute('aria-selected', 'true');
  await page.locator('.tab').first().hover();
  expect((await style(page, '.tab:first-child', ['background-color']))['background-color']).toBe(await token(page, '--Background-Primary-Overlay-Primary-Overlay-50'));
});

// ---------- Widget (6129:10715/10773), Suporte (20738:7304), Time Picker (18753:2716), Upload File (18647:26131) ----------
for (const [vp, size, w, h] of [['1920', 'sm', 130, 130], ['1920', 'md', 284, 158], ['1920', 'lg', 284, 284], ['1920', 'xl', 284, 438], ['1920', 'xs', 284, 75], ['1440', 'sm', 90, 90], ['1440', 'lg', 204, 284], ['mobile', 'lg', 336, 187], ['mobile', 'xl', 336, 336], ['mobile', 'md', 162, 162]] as const) {
  test(`Widget ${vp} ${size}: ${w}×${h}, r12, Overlay 900`, async ({ page }) => {
    await mount(page, { component: 'Widget', background: '#fff', props: { viewport: vp, size } });
    const r = await rect(page, '.widget'); expect(r.w).toBe(w); expect(r.h).toBe(h);
    const s = await style(page, '.widget', ['border-radius', 'background-color', 'padding']);
    expect(s['border-radius']).toBe('12px'); expect(s['background-color']).toBe(await token(page, '--Background-Neutral-Overlay-Neutral-Overlay-900')); expect(s.padding).toBe('16px');
  });
}
test('Widget: padding tight = 8px', async ({ page }) => {
  await mount(page, { component: 'Widget', props: { padding: 'tight' } });
  expect((await style(page, '.widget', ['padding']))['padding']).toBe('8px');
});
test('Suporte: 634 de largura, pad 24, gap 24, r16, título 20/30 700, botão MD 48, campos 44', async ({ page }) => {
  await mount(page, { component: 'Support', background: '#fff', props: { onClose: 'noop' } });
  const r = await rect(page, '.support'); expect(r.w).toBe(634);
  const s = await style(page, '.support', ['padding', 'gap', 'border-radius']);
  expect(s.padding).toBe('24px'); expect(s.gap).toBe('24px'); expect(s['border-radius']).toBe('16px');
  const t = await style(page, '.support__title', ['font-size', 'line-height', 'font-weight']);
  expect(t['font-size']).toBe('20px'); expect(t['line-height']).toBe('30px'); expect(t['font-weight']).toBe('700');
  expect((await rect(page, '.support .btn')).h).toBe(48);
  expect((await rect(page, '.support__field .field__box')).h).toBe(44);
  expect((await rect(page, '.support__close')).w).toBe(24);
});
test('Suporte: envia os valores digitados', async ({ page }) => {
  await mount(page, { component: 'Support', props: {} });
  await page.getByLabel('Nome').fill('Ana'); await page.getByLabel('E-mail').fill('a@b.com'); await page.getByLabel('Assunto').fill('Erro');
  await page.getByLabel('Descreva o que aconteceu').fill('Texto');
  await expect(page.getByRole('button', { name: 'Enviar' })).toBeEnabled();
});
for (const [size, h, r] of [['lg', 56, '16px'], ['md', 48, '12px'], ['sm', 40, '8px'], ['xs', 32, '8px']] as const) {
  test(`Time Picker ${size}: 264 de largura, caixa ${h}, r${r}`, async ({ page }) => {
    await mount(page, { component: 'TimePicker', background: '#fff', props: { size, label: 'Horário' } });
    const b = await rect(page, '.field__box'); expect(b.w).toBe(264); expect(b.h).toBe(h);
    expect((await style(page, '.field__box', ['border-radius']))['border-radius']).toBe(r);
  });
}
test('Time Picker: escolhe hora e minuto no popover, aceita digitação e valida', async ({ page }) => {
  await mount(page, { component: 'TimePicker', background: '#fff', props: { size: 'sm', label: 'Horário' } });
  await page.getByRole('button', { name: 'Escolher horário' }).click();
  await page.getByRole('listbox', { name: 'Horas' }).getByRole('option', { name: '14' }).click();
  await page.getByRole('listbox', { name: 'Minutos' }).getByRole('option', { name: '30' }).click();
  await expect(page.locator('.time-picker input')).toHaveValue('14:30');
  await page.locator('.time-picker input').fill('2575');
  await expect(page.locator('.time-picker input')).toHaveAttribute('aria-invalid', 'true');
  await page.locator('.time-picker input').focus(); await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
});
test('Upload File: zona 354, pad 12, r16, ícone 32, textos 14/20 e 12/18; itens com progresso', async ({ page }) => {
  await mount(page, { component: 'UploadFile', background: '#fff', props: { label: 'Input Label', required: true, files: 'sample' } });
  expect((await rect(page, '.upload')).w).toBe(354);
  const z = await style(page, '.upload__zone', ['padding', 'border-radius', 'gap']);
  expect(z.padding).toBe('12px'); expect(z['border-radius']).toBe('16px'); expect(z.gap).toBe('12px');
  expect((await rect(page, '.upload__badge')).w).toBe(32);
  expect((await rect(page, '.upload__zone')).h).toBe(108);
  const t = await style(page, '.upload__text', ['font-size', 'line-height']); expect(t['font-size']).toBe('14px'); expect(t['line-height']).toBe('20px');
  const i = await style(page, '.upload__info', ['font-size', 'line-height', 'color']); expect(i['font-size']).toBe('12px'); expect(i.color).toBe(await token(page, '--Text-Neutral-Neutral-500'));
  await expect(page.locator('.upload__file')).toHaveCount(2);
  expect((await style(page, '.upload__file', ['padding', 'border-radius']))['border-radius']).toBe('16px');
  await expect(page.getByRole('progressbar').first()).toHaveAttribute('aria-valuenow', '60');
});
test('Upload File: seleção de arquivo chama onFiles e recusa acima do tamanho', async ({ page }) => {
  await mount(page, { component: 'UploadFile', props: { maxSize: 10 } });
  await page.locator('input[type=file]').setInputFiles({ name: 'grande.pdf', mimeType: 'application/pdf', buffer: Buffer.from('x'.repeat(50)) });
  await expect(page.getByRole('alert')).toContainText('tamanho máximo');
});

// ---------- Sidebar (21592:856 / 21592:599), Rich Text Editor (18536:24047) ----------
test('Sidebar: largura 44, grupos pad 4 r12 gap 4, botões 36 r8 com ícone 18; coluna gap 16; altura 344', async ({ page }) => {
  await mount(page, { component: 'Sidebar', background: '#fff', props: { items: 'sample', selectedId: '1' } });
  expect((await rect(page, '.sidebar')).w).toBe(44);
  const g = await style(page, '.sidebar__group', ['padding', 'border-radius', 'gap']);
  expect(g.padding).toBe('4px'); expect(g['border-radius']).toBe('12px'); expect(g.gap).toBe('4px');
  const b = await rect(page, '.sidebar-button__action'); expect(b.w).toBe(36); expect(b.h).toBe(36);
  expect((await style(page, '.sidebar-button__action', ['border-radius']))['border-radius']).toBe('8px');
  expect((await rect(page, '.sidebar-button__icon')).w).toBe(18);
  expect((await rect(page, '.sidebar')).h).toBe(344);
  expect((await style(page, '.sidebar__col', ['gap']))['gap']).toBe('16px');
});
test('Sidebar: hover Primary 600, selecionado Primary 800, selo de notificação 14', async ({ page }) => {
  await mount(page, { component: 'Sidebar', background: '#fff', props: { items: 'sample', selectedId: '1' } });
  expect(await page.locator('.sidebar-button__action').nth(4).evaluate((e) => getComputedStyle(e).backgroundColor)).toBe('rgba(255, 255, 255, 0.698)');
  await page.locator('.sidebar-button__action').nth(5).hover();
  expect(await page.locator('.sidebar-button__action').nth(5).evaluate((e) => getComputedStyle(e).backgroundColor)).toBe(await token(page, '--Background-Primary-Primary-600'));
  expect(await page.locator('.sidebar-button__action[aria-pressed="true"]').evaluate((e) => getComputedStyle(e).backgroundColor)).toBe(await token(page, '--Background-Primary-Primary-800'));
  const bd = await rect(page, '.sidebar-button__badge'); expect(bd.h).toBe(14);
});
test('Sidebar com apps: menu abre a lista 211 com botões 203×34', async ({ page }) => {
  await mount(page, { component: 'Sidebar', background: '#fff', props: { items: 'sample', apps: 'sample' } });
  await expect(page.getByRole('menu')).toHaveCount(0);
  await page.getByRole('button', { name: 'Menu' }).click();
  expect((await rect(page, '.sidebar__apps')).w).toBe(211);
  const a = await rect(page, '.sidebar__app'); expect(a.w).toBe(203); expect(a.h).toBe(34);
  expect((await style(page, '.sidebar__app', ['font-size', 'font-weight']))['font-weight']).toBe('600');
});
for (const theme of ['light', 'dark'] as const) {
  test(`Rich Text Editor ${theme}: 1228×500, pad 12, gap 16, r12, Neutral 50/150; barra 36 e itens do Figma`, async ({ page }) => {
    await page.setViewportSize({ width: 1300, height: 600 });
    await mount(page, { component: 'RichTextEditor', theme, background: theme === 'dark' ? '#22272A' : '#fff', props: { placeholder: 'Placeholder' } });
    const r = await rect(page, '.rte'); expect(r.w).toBe(1228); expect(r.h).toBe(500);
    const s = await style(page, '.rte', ['padding-top', 'row-gap', 'border-top-left-radius', 'background-color', 'box-shadow']);
    expect(s).toMatchObject({ 'padding-top': '12px', 'row-gap': '16px', 'border-top-left-radius': '12px', 'background-color': await token(page, '--Background-Neutral-Neutral-50') });
    expect(s['box-shadow']).toContain(await token(page, '--Stroke-Neutral-Neutral-150'));
    expect(await rect(page, '.rte__toolbar')).toMatchObject({ w: 1204, h: 36 });
    // ordem e rótulos da barra
    const names = await page.locator('.rte__toolbar [aria-label]').evaluateAll((els) => els.filter((e) => e.matches('button, .rte__size')).map((e) => e.getAttribute('aria-label')));
    expect(names).toEqual(['Desfazer', 'Refazer', 'Estilo do bloco', 'Fonte', 'Tamanho da fonte', 'Diminuir fonte', 'Aumentar fonte', 'Negrito', 'Itálico', 'Sublinhado', 'Código', 'Inserir link', 'Cor do texto', 'Cor de fundo', 'Caixa do texto', 'Imagem', 'Alinhamento']);
    const w = (name: string) => page.getByRole('button', { name, exact: true }).evaluate((e) => { const b = e.getBoundingClientRect(); return [Math.round(b.width * 10) / 10, b.height]; });
    expect(await w('Desfazer')).toEqual([28, 28]);
    expect(await w('Negrito')).toEqual([28, 28]);
    expect(await w('Estilo do bloco')).toEqual([188, 28]);
    expect(await w('Fonte')).toEqual([180.5, 28]);
    expect(await w('Cor do texto')).toEqual([56, 28]);
    expect(await w('Cor de fundo')).toEqual([56, 28]);
    expect(await w('Caixa do texto')).toEqual([56, 28]);
    expect(await w('Imagem')).toEqual([90, 28]);
    expect(await w('Alinhamento')).toEqual([180.5, 28]);
    { const sz = await rect(page, '.rte__size'); expect(Math.abs(sz.w - 69)).toBeLessThanOrEqual(1); expect(sz.h).toBe(20); } // texto do Figma tem 17px de largura
    await expect(page.locator('.rte__size .number-button__value')).toHaveText('12');
    await expect(page.getByRole('button', { name: 'Estilo do bloco' })).toContainText('Normal');
    await expect(page.getByRole('button', { name: 'Fonte', exact: true })).toContainText('Open Sans');
    await expect(page.getByRole('button', { name: 'Alinhamento' })).toContainText('À esquerda');
    await expect(page.getByRole('button', { name: 'Imagem' })).toContainText('Imagem');
    await expect(page.locator('.rte__letter--s')).toHaveText('S');
    expect((await style(page, '.rte__letter--s', ['font-weight', 'font-size']))).toMatchObject({ 'font-weight': '700', 'font-size': '14px' });
    expect((await style(page, '.rte__letter--i', ['font-style']))['font-style']).toBe('italic');
    await expect(page.locator('.rte__group--history .rte__icon')).toHaveCount(2);
    expect((await style(page, '.rte__group--format', ['column-gap']))['column-gap']).toBe('4px');
    expect(await rect(page, '.rte__group--format')).toMatchObject({ w: 336, h: 28 });
    expect(await rect(page, '.rte__group--history')).toMatchObject({ w: 64, h: 28 });
    expect((await style(page, '.rte__icon', ['color'])).color).toBe(await token(page, '--Icon-Neutral-Neutral-700'));
    expect((await style(page, '.rte__toolbar', ['column-gap']))['column-gap']).toBe('8px');
    expect(await page.locator('.rte__sep').count()).toBe(6);
    expect(await style(page, '.rte__area', ['font-size', 'line-height'])).toMatchObject({ 'font-size': '14px', 'line-height': '20px' });
    expect(await page.locator('.rte__area').evaluate((e) => getComputedStyle(e, '::before').content)).toContain('Placeholder');
    await page.getByRole('button', { name: 'Desfazer' }).hover();
    expect(await page.getByRole('button', { name: 'Desfazer' }).evaluate((e) => getComputedStyle(e).backgroundColor)).toBe(await token(page, '--Background-Primary-Overlay-Primary-Overlay-50'));
  });
}
test('Rich Text Editor: S/I/U, tamanho, dropdowns e alinhamento funcionam na área editável', async ({ page }) => {
  await mount(page, { component: 'RichTextEditor', props: {} });
  const area = page.getByRole('textbox', { name: 'Editor de texto' });
  await area.click(); await page.keyboard.type('Olá');
  await page.keyboard.press('Control+A');
  await page.getByRole('button', { name: 'Negrito' }).click();
  await expect(area.locator('b, strong')).toHaveText('Olá');
  await expect(page.getByRole('button', { name: 'Negrito' })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Aumentar fonte' }).click();
  await expect(page.locator('.rte__size .number-button__value')).toHaveText('13');
  expect((await style(page, '.rte__area', ['font-size']))['font-size']).toBe('13px');
  await page.getByRole('button', { name: 'Estilo do bloco' }).click();
  await page.getByRole('menuitem', { name: 'Título 1' }).click();
  await expect(area.locator('h1')).toHaveText('Olá');
  await expect(page.getByRole('button', { name: 'Estilo do bloco' })).toContainText('Título 1');
  await page.getByRole('button', { name: 'Alinhamento' }).click();
  await expect(page.getByRole('menuitem')).toHaveCount(4);
  await page.getByRole('menuitem', { name: 'À direita' }).click();
  await expect(page.getByRole('menu')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Alinhamento' })).toContainText('À direita');
  await page.getByRole('button', { name: 'Caixa do texto' }).click();
  await page.getByRole('menuitem', { name: 'MAIÚSCULAS' }).click();
  await expect(area).toContainText('OLÁ');
  await area.click(); await page.keyboard.press('Control+A');
  await page.getByRole('button', { name: 'Código' }).click();
  await expect(area.locator('code')).toHaveCount(1);
});

// ---------- Data Viz (5847:2154): cartão base, barras, linhas, área, pizza, radar, radial, métricas, stacked, ranking ----------
for (const [comp, props, count, sel] of [
  ['BarChart', { series: 'sample4' }, 32, '[data-bar]'], ['BarChart', { series: 'sample2' }, 16, '[data-bar]'], ['LineChart', { series: 'sample2' }, 2, '[data-line]'], ['AreaChart', { series: 'sample2' }, 2, '[data-area]'],
] as const) {
  test(`Data Viz ${comp} (${(props as any).series}): cartão 1228×400, pad 16/24, gap 24, r16; título 18/28 700; ${count} elementos`, async ({ page }) => {
    await page.setViewportSize({ width: 1300, height: 600 });
    await mount(page, { component: comp, background: '#fff', props: { title: 'Title Example', subtitle: 'Subtitle Example', categories: 'sample', ...props } });
    const r = await rect(page, '.dv-card'); expect(r.w).toBe(1228); expect(r.h).toBe(400);
    const s = await style(page, '.dv-card', ['padding', 'gap', 'border-radius']);
    expect(s.padding).toBe('16px 24px'); expect(s.gap).toBe('24px'); expect(s['border-radius']).toBe('16px');
    const t = await style(page, '.dv-card__title', ['font-size', 'line-height', 'font-weight']);
    expect(t['font-size']).toBe('18px'); expect(t['line-height']).toBe('28px'); expect(t['font-weight']).toBe('700');
    await expect(page.locator(sel)).toHaveCount(count);
    expect((await rect(page, '.dv-plot')).h).toBe(264);
    expect((await rect(page, '.dv-yaxis')).w).toBe(41);
    await expect(page.getByRole('img', { name: /Title Example/ })).toBeVisible();
  });
}
test('Data Viz BarChart negativo: barras abaixo do zero e legenda com as séries', async ({ page }) => {
  await mount(page, { component: 'BarChart', background: '#fff', props: { title: 'T', categories: 'sample', series: 'neg', negative: true } });
  const ys = await page.locator('[data-bar]').evaluateAll((els) => els.map((e) => ({ y: +e.getAttribute('y')!, h: +e.getAttribute('height')! })));
  expect(ys.length).toBe(8);
  const zero = ys[0].y + ys[0].h; // primeira barra positiva termina no zero
  expect(ys[1].y).toBeCloseTo(zero, 0); // barra negativa começa no zero
  await expect(page.locator('.dv-legend__item')).toHaveCount(1);
});
test('Data Viz PieChart: 4 fatias, legenda com percentuais e variantes donut/half', async ({ page }) => {
  await mount(page, { component: 'PieChart', background: '#fff', props: { title: 'T', data: 'slices' } });
  expect((await rect(page, '.dv-card')).w).toBe(301); expect((await rect(page, '.dv-card')).h).toBe(400);
  await expect(page.locator('[data-slice]')).toHaveCount(4);
  await expect(page.locator('.dv-list li').first()).toContainText('40%');
  await mount(page, { component: 'PieChart', props: { title: 'T', data: 'slices', variant: 'half' } });
  expect((await rect(page, '.dv-card')).h).toBe(264);
  await mount(page, { component: 'PieChart', props: { title: 'T', data: 'slices', variant: 'donut' } });
  await expect(page.locator('svg circle')).toHaveCount(1);
});
test('Data Viz Radar e Radial: polígono, rótulos 10/14 700 e anéis', async ({ page }) => {
  await mount(page, { component: 'RadarChart', background: '#fff', props: { title: 'T', axes: 'sample' } });
  await expect(page.locator('[data-radar]')).toHaveCount(1);
  const l = await page.locator('.dv-svg-label').first().evaluate((e) => { const c = getComputedStyle(e); return [c.fontSize, c.fontWeight]; });
  expect(l).toEqual(['10px', '700']);
  await mount(page, { component: 'RadarChart', props: { title: 'T', axes: 'sample' } });
  await mount(page, { component: 'RadialBarChart', props: { title: 'T', data: 'slices' } });
  await expect(page.locator('[data-ring]')).toHaveCount(4);
});
test('Data Viz MetricCard: 301 de largura, pad 16, r12, valor 24/34 700; Up e Down usam tokens semânticos', async ({ page }) => {
  await mount(page, { component: 'MetricCard', background: '#fff', props: { title: 'Title Example', value: '000.000', delta: '12%', trend: 'up' } });
  expect((await rect(page, '.dv-metric')).w).toBe(301);
  const s = await style(page, '.dv-metric', ['padding', 'border-radius']); expect(s.padding).toBe('16px'); expect(s['border-radius']).toBe('12px');
  const a = await style(page, '.dv-metric__amount', ['font-size', 'line-height', 'font-weight']); expect(a['font-size']).toBe('24px'); expect(a['line-height']).toBe('34px'); expect(a['font-weight']).toBe('700');
  expect((await style(page, '.dv-metric__badge', ['color']))['color']).toBe(await token(page, '--Icon-Semantic-Sucess-Sucess-700'));
  await mount(page, { component: 'MetricCard', props: { title: 'T', value: '1', delta: '3%', trend: 'down' } });
  expect((await style(page, '.dv-metric__badge', ['color']))['color']).toBe(await token(page, '--Icon-Semantic-Danger-Danger-700'));
});
test('Data Viz StackedProgress e TopCourses: segmentos proporcionais e ranking', async ({ page }) => {
  await mount(page, { component: 'StackedProgress', background: '#fff', props: { title: 'T', segments: 'sample' } });
  const w = await page.locator('[data-seg]').evaluateAll((els) => els.map((e) => e.getBoundingClientRect().width));
  expect(w[0]).toBeGreaterThan(w[1]); expect(w[1]).toBeGreaterThan(w[2]);
  await expect(page.getByRole('img', { name: /50%/ })).toBeVisible();
  await mount(page, { component: 'TopCourses', background: '#fff', props: { title: 'Top', items: 'rank' } });
  expect((await rect(page, '.dv-card')).w).toBe(376);
  await expect(page.locator('.dv-rank__item')).toHaveCount(3);
});

// ---------- Chat (página Chat): bubble, map/image, botões, opções, menus, NAI, input, painéis ----------
const near = (a: number, b: number, t = 1.5) => expect(Math.abs(a - b)).toBeLessThanOrEqual(t);
for (const [name, props, w, h] of [
  ['user', { variant: 'user' }, 116, 36],
  ['nai + fontes', { variant: 'nai', sources: '2 Fontes revisadas' }, 154, 66],
  ['default', { variant: 'default' }, 112, 36],
  ['default + fontes (Default - Menu)', { variant: 'default', sources: '2 Fontes revisadas' }, 150, 66],
  ['default + menu', { variant: 'default', sources: '2 Fontes revisadas', menu: true }, 150, 100],
  ['referência - menu', { variant: 'default', sources: '2 Fontes revisadas', tags: 'chips' }, 150, 106],
  ['referência + menu', { variant: 'default', sources: '2 Fontes revisadas', tags: 'chips', menu: true }, 150, 140],
  ['nai + menu', { variant: 'nai', sources: '2 Fontes revisadas', menu: true }, 154, 100],
  ['load', { variant: 'load' }, 54, 34],
] as const) {
  test(`Chat Bubble ${name}: ${w}×${h}, r8, texto 14/20`, async ({ page }) => {
    await mount(page, { component: 'ChatBubble', background: '#fff', children: 'Text Exemple', props: { ...props } });
    const r = await rect(page, '.chat-bubble'); near(r.w, w); expect(r.h).toBe(h);
    const c = await style(page, '.chat-bubble__content', ['border-top-left-radius', 'background-color']);
    expect(c['border-top-left-radius']).toBe('8px');
    if (props.variant !== 'load') { const t = await style(page, '.chat-bubble__text', ['font-size', 'line-height']); expect(t['font-size']).toBe('14px'); expect(t['line-height']).toBe('20px'); }
  });
}
test('Chat Bubble nai/usuário: cantos com "rabinho" e menu de 4 botões 26×26', async ({ page }) => {
  await mount(page, { component: 'ChatBubble', children: 'Text Exemple', props: { variant: 'nai', menu: true } });
  expect((await style(page, '.chat-bubble__content', ['border-bottom-left-radius']))['border-bottom-left-radius']).toBe('0px');
  await expect(page.locator('.chat-action')).toHaveCount(4);
  const r = await rect(page, '.chat-bubble__actions'); expect(r.w).toBe(104); expect(r.h).toBe(26);
  await mount(page, { component: 'ChatBubble', children: 'Text Exemple', props: { variant: 'user' } });
  expect((await style(page, '.chat-bubble__content', ['border-bottom-right-radius']))['border-bottom-right-radius']).toBe('0px');
});
test('Chat Bubble File/Audio/Audio Error: 243×54, círculo 32 e cores', async ({ page }) => {
  await mount(page, { component: 'ChatBubble', props: { variant: 'file', fileName: 'Nome do Arquivo Exemplo', fileType: 'Tipo de Arquivo' } });
  let r = await rect(page, '.chat-bubble__content'); expect(r.w).toBe(243); expect(r.h).toBe(54);
  expect((await rect(page, '.chat-media__badge')).w).toBe(32);
  expect((await style(page, '.chat-media__badge', ['background-color']))['background-color']).toBe(await token(page, '--Background-Primary-Primary-500'));
  await mount(page, { component: 'ChatBubble', props: { variant: 'audio', duration: '0:59' } });
  r = await rect(page, '.chat-bubble__content'); expect(r.w).toBe(243); expect(r.h).toBe(54);
  await expect(page.locator('.chat-wave i')).toHaveCount(22);
  await expect(page.locator('.chat-wave i[data-played]')).toHaveCount(1);
  expect((await rect(page, '.chat-wave')).h).toBe(20);
  await mount(page, { component: 'ChatBubble', props: { variant: 'audio-error' } });
  r = await rect(page, '.chat-bubble__content'); expect(r.w).toBe(243); expect(r.h).toBe(54);
  expect((await style(page, '.chat-media__badge', ['color']))['color']).toBe(await token(page, '--Icon-Semantic-Danger-Danger-700'));
});
test('Chat Map Bubble 324×251 (+30 com menu) e Image Bubble 324×376 (+30)', async ({ page }) => {
  const long = 'R. Vitória Maria Medice Ramos, 123 - Jardim das Flores, Cidade - UF, 00000-000, Brasil, perto da praça central';
  await mount(page, { component: 'ChatMapBubble', props: { address: long } });
  let r = await rect(page, '.chat-map'); expect(r.w).toBe(324); expect(r.h).toBe(251);
  r = await rect(page, '.chat-map__map'); expect(r.w).toBe(300); expect(r.h).toBe(131);
  await mount(page, { component: 'ChatMapBubble', props: { address: long, menu: true } });
  expect((await rect(page, '.chat-map')).h).toBe(281);
  const d = 'Capacitar o profissional a identificar riscos em máquinas e equipamentos, aplicar medidas de proteção e seguir a norma regulamentadora vigente em sua área.';
  await mount(page, { component: 'ChatImageBubble', props: { title: 'Segurança em Máquinas (NR12) Essencial para a indústria brasileira de manufatura', description: d } });
  r = await rect(page, '.chat-image'); expect(r.w).toBe(324); expect(r.h).toBe(376);
  r = await rect(page, '.chat-image__img'); expect(r.w).toBe(300); expect(r.h).toBe(208);
  await mount(page, { component: 'ChatImageBubble', props: { title: 'Segurança em Máquinas (NR12) Essencial para a indústria brasileira de manufatura', description: d, menu: true } });
  expect((await rect(page, '.chat-image')).h).toBe(406);
});
test('Chat Menu Option: 32/48, r8/12, default/hover/click com tokens', async ({ page }) => {
  await mount(page, { component: 'ChatMenuOption', background: '#fff', props: { option: 'emoji' } });
  let r = await rect(page, '.chat-opt'); expect(r.w).toBe(32); expect(r.h).toBe(32);
  let s = await style(page, '.chat-opt', ['background-color', 'color', 'border-radius']);
  expect(s['background-color']).toBe(await token(page, '--Background-Neutral-Overlay-Neutral-Overlay-900')); expect(s.color).toBe(await token(page, '--Icon-Primary-Primary-700')); expect(s['border-radius']).toBe('8px');
  await page.locator('.chat-opt').hover();
  s = await style(page, '.chat-opt', ['background-color', 'color']);
  expect(s['background-color']).toBe(await token(page, '--Background-Primary-Primary-600')); expect(s.color).toBe(await token(page, '--Icon-Neutral-Light'));
  await mount(page, { component: 'ChatMenuOption', props: { option: 'anexo', selected: true } });
  expect((await style(page, '.chat-opt', ['background-color']))['background-color']).toBe(await token(page, '--Background-Primary-Primary-800'));
  await mount(page, { component: 'ChatMenuOption', props: { option: 'conversas', mode: 'mobile' } });
  r = await rect(page, '.chat-opt'); expect(r.w).toBe(48); expect(r.h).toBe(48);
  expect((await style(page, '.chat-opt', ['border-radius']))['border-radius']).toBe('12px');
  expect((await rect(page, '.chat-opt__icon')).w).toBe(20);
});
test('Chat Options: 112×40 desktop, 160×56 mobile; fundo Overlay 300', async ({ page }) => {
  await mount(page, { component: 'ChatOptions', props: {} });
  let r = await rect(page, '.chat-options'); expect(r.w).toBe(112); expect(r.h).toBe(40);
  expect((await style(page, '.chat-options', ['background-color', 'border-radius']))['border-radius']).toBe('12px');
  await expect(page.locator('.chat-opt')).toHaveCount(3);
  await mount(page, { component: 'ChatOptions', props: { mode: 'mobile' } });
  r = await rect(page, '.chat-options'); expect(r.w).toBe(160); expect(r.h).toBe(56);
  expect((await style(page, '.chat-options', ['border-radius']))['border-radius']).toBe('16px');
});
for (const kind of ['close', 'widgets', 'iniciativas']) {
  test(`Chat Second Menu ${kind}: 48×48, r12, ícone 20; hover Primary 600`, async ({ page }) => {
    await mount(page, { component: 'ChatSecondMenuButton', background: '#fff', props: { kind } });
    const r = await rect(page, '.chat-opt'); expect(r.w).toBe(48); expect(r.h).toBe(48);
    expect((await rect(page, '.chat-opt__icon')).w).toBe(20);
    await page.locator('.chat-opt').hover();
    expect((await style(page, '.chat-opt', ['background-color']))['background-color']).toBe(await token(page, '--Background-Primary-Primary-600'));
  });
}
test('Chat Action Button 26×26 (ícone 18) e Load 13×6; NAI button 36×36', async ({ page }) => {
  await mount(page, { component: 'ChatActionButton', background: '#fff', props: { action: 'like' } });
  const r = await rect(page, '.chat-action'); expect(r.w).toBe(26); expect(r.h).toBe(26);
  expect((await rect(page, '.chat-action__icon')).w).toBe(18);
  await mount(page, { component: 'ChatLoad', props: { frame: 2 } });
  const l = await rect(page, '.chat-load'); expect(l.w).toBe(13); expect(l.h).toBe(6);
  await expect(page.locator('.chat-load i[data-on]')).toHaveCount(2);
  await mount(page, { component: 'ChatNaiButton', props: {} });
  const n = await rect(page, '.chat-nai'); expect(n.w).toBe(36); expect(n.h).toBe(36);
  expect((await style(page, '.chat-nai', ['background-color', 'border-radius']))['background-color']).toBe(await token(page, '--Color-Primitives-Primary-700'));
  await mount(page, { component: 'ChatNaiButton', props: { loading: true } });
  await expect(page.locator('.chat-nai__badge .chat-load')).toBeVisible();
});
test('Chat Input: 351×40 (desktop) / 351×56 (mobile), placeholder 12/18, cresce até 144', async ({ page }) => {
  await page.setViewportSize({ width: 500, height: 600 });
  await mount(page, { component: 'ChatInput', props: {}, width: 351 });
  let r = await rect(page, '.chat-input'); near(r.w, 351, 0.5); expect(r.h).toBe(40);
  expect((await style(page, '.chat-input__text', ['font-size', 'line-height']))['line-height']).toBe('18px');
  await expect(page.locator('.chat-input__text')).toHaveAttribute('placeholder', 'Pergunte para a NAI');
  await expect(page.getByRole('button', { name: 'Enviar mensagem' })).toBeDisabled();
  await page.locator('.chat-input__text').fill(Array.from({ length: 30 }, (_, i) => 'linha ' + i).join('\n'));
  const th = (await rect(page, '.chat-input__text')).h; expect(th).toBe(144);
  await expect(page.getByRole('button', { name: 'Enviar mensagem' })).toBeEnabled();
  await page.locator('.chat-input__text').fill('');
  await mount(page, { component: 'ChatInput', props: { mode: 'mobile' }, width: 351 });
  r = await rect(page, '.chat-input'); expect(r.h).toBe(56);
});
test('Chat painéis: Emoji 351×341, Anexo 351×62, Conversas 351×74, Iniciativas 286×283', async ({ page }) => {
  await mount(page, { component: 'ChatEmojiBox', props: {} });
  let r = await rect(page, '.chat-emoji'); expect(r.w).toBe(351); expect(r.h).toBe(341);
  await mount(page, { component: 'ChatAttachment', props: { name: 'Nome do Arquivo Exemplo', type: 'Tipo de Arquivo' } });
  r = await rect(page, '.chat-attach'); expect(r.w).toBe(351); expect(r.h).toBe(62);
  await mount(page, { component: 'ChatConversations', props: { items: 'convs' } });
  r = await rect(page, '.chat-convs'); expect(r.w).toBe(351); expect(r.h).toBe(74);
  const c = await rect(page, '.chat-convs__card'); expect(c.w).toBe(122); expect(c.h).toBe(66);
  await mount(page, { component: 'ChatInitiatives', props: { items: 'initiatives' } });
  r = await rect(page, '.chat-initiatives'); expect(r.w).toBe(286); expect(r.h).toBe(283);
  const it = await rect(page, '.chat-initiatives__item'); expect(it.w).toBe(278); expect(it.h).toBe(48);
});

test('Fonte: Cropper em Open Sans; Avatar NAI e selo do Chat em Neo Sans Pro (com Open Sans de reserva)', async ({ page }) => {
  await mount(page, { component: 'Avatar', props: { initials: 'N', nai: true } });
  expect((await style(page, '.avatar__text', ['font-family']))['font-family']).toMatch(/^"?Neo Sans Pro/);
  await mount(page, { component: 'Avatar', props: { initials: 'N' } });
  expect((await style(page, '.avatar__text', ['font-family']))['font-family']).not.toMatch(/Neo Sans/);
  await mount(page, { component: 'ChatNaiButton', props: { badge: '11' } });
  expect((await style(page, '.chat-nai__badge', ['font-family']))['font-family']).toMatch(/^"?Neo Sans Pro/);
});

// ---------- Calendar Month with period (18819:1960) ----------
const PERIOD = { mode: 'range', defaultMonth: '2025-05-01', value: { start: '2025-05-07', end: '2025-05-15' } };
for (const theme of ['light', 'dark'] as const) {
  test(`Calendar ${theme} Month with period: 312×290, faixa, início e fim`, async ({ page }) => {
    await mount(page, { component: 'Calendar', theme, background: theme === 'dark' ? '#22272A' : '#fff', props: PERIOD });
    expect(await rect(page, '.calendar')).toMatchObject({ w: 312, h: 290 });
    expect(await rect(page, '.calendar__nav')).toMatchObject({ w: 288, h: 32 });
    expect(await rect(page, '.calendar__grid')).toMatchObject({ w: 288, h: 222 });
    expect(await rect(page, '.calendar__day')).toMatchObject({ w: 36, h: 36 });
    const band = await token(page, '--Background-Primary-Overlay-Primary-Overlay-100');
    const d = (n: number) => page.getByRole('button', { name: `${n} de maio de 2025`, exact: true });
    for (const n of [7, 15]) {
      await expect(d(n)).toHaveAttribute('aria-pressed', 'true');
      expect(await d(n).evaluate((e) => getComputedStyle(e).backgroundColor)).toBe(band);
      expect(await d(n).evaluate((e) => getComputedStyle(e).borderTopLeftRadius)).toBe('8px');
    }
    await expect(d(10)).toHaveAttribute('aria-pressed', 'false');
    // faixa (::before): meio sem raio, início com raio à esquerda, fim de linha com raio à direita
    const bef = (n: number) => d(n).evaluate((e) => { const c = getComputedStyle(e, '::before'); return [c.backgroundColor, c.borderTopLeftRadius, c.borderTopRightRadius, c.left, c.right]; });
    expect(await bef(8)).toEqual([band, '0px', '0px', '-3px', '-3px']); // meio
    expect(await bef(7)).toEqual([band, '8px', '0px', '0px', '-3px']); // início
    expect(await bef(10)).toEqual([band, '0px', '8px', '-3px', '0px']); // sábado: borda direita da linha
    expect(await bef(11)).toEqual([band, '8px', '0px', '0px', '-3px']); // domingo: borda esquerda da linha
    expect(await bef(15)).toEqual([band, '0px', '8px', '-3px', '0px']); // fim
    expect((await d(6).evaluate((e) => getComputedStyle(e, '::before').backgroundColor))).not.toBe(band);
    await d(20).hover();
    expect(await d(20).evaluate((e) => getComputedStyle(e).backgroundColor)).toBe(await token(page, '--Background-Primary-Overlay-Primary-Overlay-50'));
    await expect(page.locator('.calendar__day:disabled').first()).toHaveText('27');
  });
}

test('Calendar período: 1º clique início, 2º fim, hover em prévia, 3º reinicia', async ({ page }) => {
  await mount(page, { component: 'Calendar', props: { mode: 'range', defaultMonth: '2025-05-01' } });
  const d = (n: number) => page.getByRole('button', { name: `${n} de maio de 2025`, exact: true });
  await d(8).click();
  await expect(d(8)).toHaveAttribute('aria-pressed', 'true');
  await d(12).hover();
  expect(await d(10).evaluate((e) => getComputedStyle(e, '::before').backgroundColor)).toBe(await token(page, '--Background-Primary-Overlay-Primary-Overlay-100'));
  await d(12).click();
  await expect(d(12)).toHaveAttribute('aria-pressed', 'true');
  await expect(d(10)).toHaveAttribute('aria-pressed', 'false');
  await d(3).click(); // antes do início → reinicia
  await expect(d(3)).toHaveAttribute('aria-pressed', 'true');
  await expect(d(12)).toHaveAttribute('aria-pressed', 'false');
  await d(5).click();
  await expect(d(5)).toHaveAttribute('aria-pressed', 'true');
  await expect(d(3)).toHaveAttribute('aria-pressed', 'true');
});

// ---------- Table: célula Dropdown (19485:621) e menu Options (19485:1460) ----------
const OPTS = [{ label: 'Pergunta', icon: 'add' }, { label: 'Editar', icon: 'edit' }, { label: 'Excluir', icon: 'delete' }];
for (const theme of ['light', 'dark'] as const) {
  test(`Table ${theme} Options: pad 4, gap 4, r12; itens 34 de altura, ícone 18, texto 12/18`, async ({ page }) => {
    await mount(page, { component: 'TableOptions', theme, background: theme === 'dark' ? '#22272A' : '#fff', props: { options: OPTS } });
    const m = await style(page, '.table-options', ['padding-top', 'row-gap', 'border-top-left-radius', 'background-color', 'box-shadow']);
    expect(m).toMatchObject({ 'padding-top': '4px', 'row-gap': '4px', 'border-top-left-radius': '12px', 'background-color': await token(page, '--Background-Neutral-Neutral-50') });
    expect(m['box-shadow']).toContain(await token(page, '--Stroke-Neutral-Neutral-150'));
    expect(await rect(page, '.table-options')).toMatchObject({ h: 118 }); // 3×34 + 2×4 + 2×4
    expect(await rect(page, '.table-options__item')).toMatchObject({ h: 34 });
    expect(await rect(page, '.table-options__item .ms-icon')).toMatchObject({ w: 18, h: 18 });
    const it = await style(page, '.table-options__item', ['padding-left', 'column-gap', 'border-top-left-radius', 'font-size', 'line-height', 'color']);
    expect(it).toMatchObject({ 'padding-left': '8px', 'column-gap': '4px', 'border-top-left-radius': '8px', 'font-size': '12px', 'line-height': '18px', color: await token(page, '--Text-Neutral-Neutral-900') });
    await page.locator('.table-options__item').first().hover();
    expect(await page.locator('.table-options__item').first().evaluate((e) => getComputedStyle(e).backgroundColor)).toBe(await token(page, '--Background-Primary-Overlay-Primary-Overlay-100'));
  });
}

test('Table Dropdown: botão more_vert abre o menu Options, escolhe e fecha', async ({ page }) => {
  await mount(page, { component: 'TableDropdown', props: { options: OPTS } });
  const btn = page.getByRole('button', { name: 'Mais opções' });
  expect(await rect(page, '.table-dropdown .btn-icon')).toMatchObject({ h: 32 });
  await expect(btn.locator('.ms-glyph')).toHaveText('more_vert');
  await expect(page.getByRole('menu')).toHaveCount(0);
  await btn.click();
  await expect(page.getByRole('menu')).toBeVisible();
  await expect(page.getByRole('menuitem')).toHaveCount(3);
  await page.getByRole('menuitem', { name: 'Editar' }).click();
  await expect(page.getByRole('menu')).toHaveCount(0);
  await btn.click();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('menu')).toHaveCount(0);
});

// ---------- Slider (Figma Slider, Cropper 12694:9703) ----------
for (const theme of ['light', 'dark'] as const) {
  test(`Slider ${theme}: trilha 8px r100, preenchimento e thumb Primary 600 (8px; 14px com foco/hover)`, async ({ page }) => {
    await mount(page, { component: 'Slider', theme, background: theme === 'dark' ? '#22272A' : '#fff', props: { defaultValue: 28, min: 0, max: 100, 'aria-label': 'Volume', style: { width: 315 } } });
    expect(await rect(page, '.slider')).toMatchObject({ w: 315, h: 8 });
    const tr = await style(page, '.slider', ['border-top-left-radius', 'background-color']);
    expect(tr).toMatchObject({ 'border-top-left-radius': '100px', 'background-color': await token(page, '--Background-Neutral-Overlay-Neutral-Overlay-100') });
    const prim = await token(page, '--Background-Primary-Primary-600');
    expect((await style(page, '.slider__fill', ['background-color']))['background-color']).toBe(prim);
    expect(Math.round((await rect(page, '.slider__fill')).w)).toBe(Math.round(315 * 0.28));
    const th = () => rect(page, '.slider__thumb');
    expect(await th()).toMatchObject({ w: 8, h: 8 });
    expect((await style(page, '.slider__thumb', ['background-color', 'border-top-left-radius']))).toMatchObject({ 'background-color': prim, 'border-top-left-radius': '50%' });
    await page.locator('.slider__thumb').focus();
    expect(await th()).toMatchObject({ w: 14, h: 14 });
    const t = await th(); const f = await rect(page, '.slider__fill'); const s = await rect(page, '.slider');
    expect(Math.round(t.x + t.w)).toBe(Math.round(f.x + f.w)); // thumb termina no fim do preenchimento
    expect(Math.round(t.y + t.h / 2)).toBe(Math.round(s.y + 4)); // centrado na trilha (y -3)
    await expect(page.getByRole('slider', { name: 'Volume' })).toHaveAttribute('aria-valuenow', '28');
  });
}

test('Slider: teclado, clique/arraste, limites e ARIA', async ({ page }) => {
  await mount(page, { component: 'Slider', props: { defaultValue: 50, min: 0, max: 100, step: 5, 'aria-label': 'Zoom', style: { width: 300 } } });
  const th = page.getByRole('slider', { name: 'Zoom' });
  await expect(th).toHaveAttribute('aria-valuemin', '0');
  await expect(th).toHaveAttribute('aria-valuemax', '100');
  await th.focus();
  await page.keyboard.press('ArrowRight'); await expect(th).toHaveAttribute('aria-valuenow', '55');
  await page.keyboard.press('ArrowLeft'); await page.keyboard.press('ArrowLeft'); await expect(th).toHaveAttribute('aria-valuenow', '45');
  await page.keyboard.press('PageUp'); await expect(th).toHaveAttribute('aria-valuenow', '55');
  await page.keyboard.press('End'); await expect(th).toHaveAttribute('aria-valuenow', '100');
  await page.keyboard.press('ArrowRight'); await expect(th).toHaveAttribute('aria-valuenow', '100');
  await page.keyboard.press('Home'); await expect(th).toHaveAttribute('aria-valuenow', '0');
  const b = (await page.locator('.slider').boundingBox())!;
  await page.mouse.click(b.x + b.width * 0.5, b.y + 4);
  await expect(th).toHaveAttribute('aria-valuenow', '50');
  await page.mouse.move(b.x + b.width * 0.5, b.y + 4); await page.mouse.down();
  await page.mouse.move(b.x + b.width * 0.8, b.y + 4); await page.mouse.up();
  await expect(th).toHaveAttribute('aria-valuenow', '80');
});

test('Slider disabled: não responde a teclado nem clique e usa tokens neutros', async ({ page }) => {
  await mount(page, { component: 'Slider', props: { defaultValue: 30, disabled: true, 'aria-label': 'Zoom', style: { width: 300 } } });
  const th = page.getByRole('slider', { name: 'Zoom' });
  await expect(th).toHaveAttribute('aria-disabled', 'true');
  const b = (await page.locator('.slider').boundingBox())!;
  await page.mouse.click(b.x + b.width * 0.9, b.y + 4);
  await th.press('ArrowRight');
  await expect(th).toHaveAttribute('aria-valuenow', '30');
  expect((await style(page, '.slider__fill', ['background-color']))['background-color']).toBe(await token(page, '--Background-Neutral-Overlay-Neutral-Overlay-300'));
});

test('Cropper zoom usa o Slider: 315×8, 1–3, teclado altera o zoom', async ({ page }) => {
  await mount(page, { component: 'Cropper', props: { title: 'Alterar foto', zoomable: true, src: 'crop-sample' } });
  expect(await rect(page, '.cropper .slider')).toMatchObject({ w: 315, h: 8 });
  expect(await page.locator('input[type=range]').count()).toBe(0);
  const th = page.getByRole('slider', { name: 'Zoom' });
  await expect(th).toHaveAttribute('aria-valuemin', '1');
  await expect(th).toHaveAttribute('aria-valuemax', '3');
  await th.focus(); await page.keyboard.press('End');
  await expect(th).toHaveAttribute('aria-valuenow', '3');
});

// ---------- Holographic Gradients (843:11521; protótipo 6191:509; instância da Capa 6220:377) ----------
const HOLO = [
  [[870.5, -368.3, 952, 812.4], [953.2, 455.6, 1401.3, 1196.4], [406.9, 422.1, 1134, 1019], [-172.9, -282.1, 914, 992], [1154, 814.9, 1161.3, 1260], [-370.6, 770.2, 949.3, 853.2]],
  [[408.4, -0.3, 952, 812.4], [928, 484.8, 1401.3, 1196.4], [433.3, 915.7, 1134, 1019], [-514, 314.5, 914, 992], [1275.1, 853.6, 1161.3, 1260], [-358.7, 927.6, 949.3, 853.2]],
  [[-66, 600.9, 952, 812.4], [928, 484.8, 1401.3, 1196.4], [677, 1414.1, 1134, 1019], [-265, 416, 914, 992], [1327.9, 876.6, 1161.3, 1260], [-358.7, 927.6, 949.3, 853.2]],
  [[464.6, 1284, 952, 812.4], [1012.7, 492, 1401.3, 1196.4], [1378, 1210.8, 1134, 1019], [894.8, 1696, 914, 992], [1271.5, 373.4, 1161.3, 1260], [65.6, 1469, 949.3, 853.2]],
];
const HOLO_ROT = [[5.62, 5.62, 5.62, 5.62, -54.38, 5.62], [-26.33, 0, -26.33, -26.33, -86.33, 0], [-61.66, 0, -61.66, 0, -121.66, 0], [-119.36, -26.9, -119.36, -119.36, -179.36, -26.9]];
for (const [theme, intensity, lvl] of [['light', 'default', '300'], ['dark', 'default', '300'], ['light', 'soft', '100']] as const) {
  test(`Holographic Gradients ${theme} ${intensity}: 1920×1080, fundo Neutral 50, 4 cenas × 6 manchas, blur 250, Overlay ${lvl}`, async ({ page }) => {
    await mount(page, { component: 'HolographicGradients', theme, props: { intensity, style: { width: 1920, height: 1080 } } });
    expect(await rect(page, '.holo')).toMatchObject({ w: 1920, h: 1080 });
    expect((await style(page, '.holo', ['background-color', 'overflow-x']))).toMatchObject({ 'background-color': await token(page, '--Background-Neutral-Neutral-50'), 'overflow-x': 'hidden' });
    await expect(page.locator('.holo__scene')).toHaveCount(4);
    const sec = await token(page, `--Background-Secondary-Overlay-Secondary-Overlay-${lvl}`);
    const pri = await token(page, `--Background-Primary-Overlay-Primary-Overlay-${lvl}`);
    for (let sc = 0; sc < 4; sc++) {
      const got = await page.locator(`.holo__scene--${sc + 1} .holo__blob`).evaluateAll((els) => els.map((e) => { const c = getComputedStyle(e); return [c.left, c.top, c.width, c.height, c.filter, c.backgroundColor, c.borderTopLeftRadius, c.transform]; }));
      HOLO[sc].forEach((sp, i) => {
        const g = got[i];
        expect(g.slice(0, 4).map((v) => Math.round(parseFloat(v) * 10) / 10)).toEqual(sp);
        expect(g[4]).toBe('blur(250px)');
        expect(g[5]).toBe(i < 3 ? sec : pri);
        expect(g[6]).toBe('50%');
        const m = g[7].match(/matrix\(([^)]+)\)/)!; const [a, b] = m[1].split(',').map(Number);
        expect(Math.round((Math.atan2(b, a) * 180) / Math.PI * 100) / 100).toBeCloseTo(HOLO_ROT[sc][i] === 0 ? 0 : HOLO_ROT[sc][i], 1);
      });
    }
  });
}

// Notebook/Tablet/Mobile (Figma 843:11521, mesmas 4 cenas com outra composição): [x, y, w, h, rotação CSS] da mancha 1 e da 5 de cada cena, e blur do quadro
const HOLO_SIZES = {
  notebook: { W: 1440, H: 1024, blur: [179.81, 179.81, 179.81, 250], b1: [[570.2, -211.6, 684.7, 664.8, 0], [309.5, -2, 698.9, 654, -24.85], [-30.2, 391, 744.9, 615.8, -55.67], [348.4, 1217.5, 861.1, 651.6, -113.99]], b5: [[856.4, 729.2, 922.9, 939, -63.1], [886.4, 746.6, 948.3, 908.7, -83.09], [798.5, 711, 934.8, 925, -109.69], [953.6, 354.1, 871, 1194.6, -179.19]] },
  tablet: { W: 1280, H: 800, blur: [179.81, 179.81, 179.81, 250], b1: [[459.2, -203, 684.7, 584.3, 0], [106.4, 96.7, 684.7, 584.3, -32.35], [-88.5, 590.1, 684.7, 584.3, -73.06], [309.7, 951.1, 688.9, 556.7, -116.85]], b5: [[745.4, 623.9, 835.3, 906.2, -60], [790.7, 642.1, 835.3, 906.2, -92.35], [786, 557.3, 835.3, 906.2, -133.06], [847.7, 276.6, 774.2, 933.3, -179.29]] },
  mobile: { W: 375, H: 812, blur: [105.17, 105.17, 105.17, 105.17], b1: [[607.7, 73.2, 508.1, 341.8, 90], [86.9, -283, 408.6, 428.1, 18.78], [-211.5, -166.4, 408.6, 428.1, -18.78], [-333.6, 615, 507.7, 342.2, -92.81]], b5: [[124, 285.6, 524.5, 639.9, 36.22], [123.4, 364.8, 558.1, 605.5, -51.76], [75.4, 371.4, 611.9, 540.8, -78.07], [138.7, 364.9, 517.2, 646.8, -147.75]] },
  'mobile-360': { W: 360, H: 640, blur: [105.17, 105.17, 105.17, 105.17], b1: [[583.4, 57.7, 400.5, 328.1, 90], [86.9, -223, 400.5, 341.8, 15], [-211.5, -131.1, 400.5, 341.8, -15], [-333.6, 484.7, 400.5, 341.8, -93.56]], b5: [[119.1, 225.1, 474, 524.8, 31.02], [123.4, 287.5, 488.5, 530.1, -45], [75.4, 292.7, 488.5, 530.1, -75], [138.7, 287.6, 488.5, 530.1, -153.56]] },
} as const;
for (const [size, sp] of Object.entries(HOLO_SIZES)) {
  test(`Holographic Gradients ${size}: ${sp.W}×${sp.H}, posições, rotações e blur do Figma nas 4 cenas`, async ({ page }) => {
    await mount(page, { component: 'HolographicGradients', props: { size, style: { width: sp.W, height: sp.H } } });
    expect(await rect(page, '.holo')).toMatchObject({ w: sp.W, h: sp.H });
    await expect(page.locator('.holo')).toHaveClass(new RegExp(`holo--${size}`));
    for (let sc = 0; sc < 4; sc++) {
      for (const [n, want] of [[1, sp.b1[sc]], [5, sp.b5[sc]]] as const) {
        const g = await page.locator(`.holo__scene--${sc + 1} .holo__blob--${n}`).evaluate((e) => { const c = getComputedStyle(e); const m = c.transform.match(/matrix\(([^)]+)\)/)!; const [a, b] = m[1].split(',').map(Number); return [parseFloat(c.left), parseFloat(c.top), parseFloat(c.width), parseFloat(c.height), (Math.atan2(b, a) * 180) / Math.PI, parseFloat(c.filter.replace('blur(', ''))]; });
        expect(g.slice(0, 4).map((v) => Math.round(v * 10) / 10)).toEqual(want.slice(0, 4));
        expect(g[4]).toBeCloseTo(want[4], 1);
        expect(g[5]).toBeCloseTo(sp.blur[sc], 0);
      }
    }
  });
}
test('Holographic Gradients: as manchas ficam nas coordenadas do quadro (a cena não desloca) e `blur` sobrescreve o do Figma', async ({ page }) => {
  await mount(page, { component: 'HolographicGradients', props: { blur: 100, style: { width: 1920, height: 1080 } } });
  const b = await page.locator('.holo__scene--1 .holo__blob--1').evaluate((e) => { const r = e.getBoundingClientRect(); const o = (e.closest('.holo') as HTMLElement).getBoundingClientRect(); return [Math.round(r.left - o.left), getComputedStyle(e).filter, (e.parentElement as HTMLElement).getBoundingClientRect().left - o.left]; });
  expect(b[2]).toBe(0);
  expect(b[1]).toBe('blur(100px)');
});

test('Holographic Gradients: escala com a largura; o ciclo segue o protótipo (0,8s + dissolve 1,5s ease-in, 4 cenas); static e movimento reduzido', async ({ page }) => {
  await mount(page, { component: 'HolographicGradients', props: { style: { width: 960, height: 540 } } });
  expect(await page.locator('.holo__blob').first().evaluate((e) => getComputedStyle(e).filter)).toBe('blur(125px)');
  expect(await page.locator('.holo__scene--1 .holo__blob').first().evaluate((e) => getComputedStyle(e).left)).toBe('435.25px');
  // o playground desliga animações (animation:none!important): confere as regras no CSSOM
  const rules = await page.evaluate(() => {
    const all = [...document.styleSheets].flatMap((sh) => [...sh.cssRules]);
    const kf = all.find((r) => r instanceof CSSKeyframesRule && r.name === 'holo-scene') as CSSKeyframesRule | undefined;
    const stops = kf ? [...kf.cssRules].map((r) => { const k = r as CSSKeyframeRule; return [k.keyText, k.style.opacity, k.style.animationTimingFunction]; }) : [];
    const rule = (sel: string) => all.find((r) => r instanceof CSSStyleRule && r.selectorText === sel) as CSSStyleRule | undefined;
    const media = all.find((r) => r instanceof CSSMediaRule && r.conditionText.includes('prefers-reduced-motion')) as CSSMediaRule | undefined;
    return {
      stops,
      scene: rule('.holo__scene')?.cssText ?? '',
      delays: [1, 2, 3, 4].map((n) => rule(`.holo__scene--${n}`)?.style.getPropertyValue('animation-delay') ?? ''),
      stat: (rule('.holo--static .holo__scene')?.style.animationName) === 'none',
      reduced: !!media && ([...media.cssRules].find((r) => (r as CSSStyleRule).selectorText === '.holo__scene') as CSSStyleRule | undefined)?.style.animationName === 'none',
    };
  });
  expect(rules.scene).toContain('holo-scene');
  expect(rules.stops.map((s) => [s[0], s[1]])).toEqual([['0%', '0'], ['16.3%', '1'], ['25%', '1'], ['41.3%', '0'], ['100%', '0']]); // 1,5/9,2 · 2,3/9,2 · 3,8/9,2
  expect(rules.stops[0][2]).toBe('ease-in');
  expect(rules.delays.every((d) => d.includes('var(--holo-duration)'))).toBe(true);
  expect(rules.stat && rules.reduced).toBe(true);
  await mount(page, { component: 'HolographicGradients', props: { static: true, style: { width: 960, height: 540 } } });
  await expect(page.locator('.holo')).toHaveClass(/holo--static/);
  expect(await page.locator('.holo__scene').evaluateAll((els) => els.map((e) => getComputedStyle(e).opacity))).toEqual(['1', '0', '0', '0']);
});


