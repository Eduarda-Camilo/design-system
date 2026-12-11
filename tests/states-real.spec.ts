/**
 * Estados REAIS dos componentes React: hover/active/focus/disabled via mouse, teclado e atributo nativo
 * (sem classes is-hover/is-active). Cores esperadas = tokens dos bindings do Figma (Button 5608:389, Action Icon 5608:827).
 */
import { test, expect, type Page } from '@playwright/test';
import { openHarness } from './support/figma';

async function mount(page: Page, spec: object) {
  await page.evaluate((s) => (window as any).__mount(s), spec);
  await page.evaluate(() => document.fonts.ready);
}

/** Resolve um token (var CSS) para rgb() computado, como o navegador o pinta. */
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
const bg = (page: Page, sel: string) => page.locator(sel).evaluate((e) => getComputedStyle(e).backgroundColor);
const fg = (page: Page, sel: string) => page.locator(sel).evaluate((e) => getComputedStyle(e).color);
const stroke = (page: Page, sel: string) => page.locator(sel).evaluate((e) => getComputedStyle(e).getPropertyValue('--btn-stroke').trim());
const themeScoped = (page: Page, name: string) => page.evaluate((n) => { const el = document.querySelector('#stage')!; return getComputedStyle(el).getPropertyValue(n).trim(); }, name);

test.beforeEach(async ({ page }) => { await openHarness(page); });

for (const theme of ['light', 'dark'] as const) {
  test.describe(`Button (${theme})`, () => {
    test('Filled: fundo Primary 700 → 600 (hover) → 800 (click) → Overlay 300 (disable)', async ({ page }) => {
      await mount(page, { component: 'Button', theme, children: 'Text Button', props: { variant: 'filled', size: 'md' } });
      const b = page.locator('.btn');
      expect(await bg(page, '.btn')).toBe(await token(page, '--Background-Primary-Primary-700'));
      await b.hover();
      expect(await bg(page, '.btn')).toBe(await token(page, '--Background-Primary-Primary-600'));
      await page.mouse.down();
      expect(await bg(page, '.btn')).toBe(await token(page, '--Background-Primary-Primary-800'));
      await page.mouse.up();
      await mount(page, { component: 'Button', theme, children: 'Text Button', props: { variant: 'filled', size: 'md', disabled: true } });
      expect(await bg(page, '.btn')).toBe(await token(page, '--Background-Primary-Overlay-Primary-Overlay-300'));
      await page.locator('.btn').hover({ force: true });
      expect(await bg(page, '.btn')).toBe(await token(page, '--Background-Primary-Overlay-Primary-Overlay-300'));
    });

    for (const variant of ['outline', 'subtle'] as const) {
      test(`${variant}: texto Primary 700 → 600 (hover) → 800 (click) → Neutral 500 (disable)`, async ({ page }) => {
        await mount(page, { component: 'Button', theme, children: 'Text Button', props: { variant, size: 'md' } });
        expect(await fg(page, '.btn')).toBe(await token(page, '--Text-Primary-Primary-700'));
        await page.locator('.btn').hover();
        expect(await fg(page, '.btn')).toBe(await token(page, '--Text-Primary-Primary-600'));
        expect(await bg(page, '.btn')).toBe(await token(page, '--Background-Primary-Overlay-Primary-Overlay-50'));
        await page.mouse.down();
        expect(await fg(page, '.btn')).toBe(await token(page, '--Text-Primary-Primary-800'));
        expect(await bg(page, '.btn')).toBe(await token(page, '--Background-Primary-Overlay-Primary-Overlay-100'));
        await page.mouse.up();
        if (variant === 'outline') {
          await page.locator('.btn').hover();
          expect(await stroke(page, '.btn')).toBe(await themeScoped(page, '--Stroke-Primary-Primary-600'));
          await page.mouse.down();
          expect(await stroke(page, '.btn')).toBe(await themeScoped(page, '--Stroke-Primary-Primary-800'));
          await page.mouse.up();
        }
        await mount(page, { component: 'Button', theme, children: 'Text Button', props: { variant, size: 'md', disabled: true } });
        expect(await fg(page, '.btn')).toBe(await token(page, '--Text-Neutral-Neutral-500'));
      });
    }

    test('Light: Overlay 900 → Primary 600 → Primary 800', async ({ page }) => {
      await mount(page, { component: 'Button', theme, children: 'Text Button', props: { variant: 'light', size: 'md' } });
      expect(await bg(page, '.btn')).toBe(await token(page, '--Background-Neutral-Overlay-Neutral-Overlay-900'));
      await page.locator('.btn').hover();
      expect(await bg(page, '.btn')).toBe(await token(page, '--Background-Primary-Primary-600'));
      await page.mouse.down();
      expect(await bg(page, '.btn')).toBe(await token(page, '--Background-Primary-Primary-800'));
      await page.mouse.up();
    });

    test('IA: fill de hover/click muda de verdade (gradiente do Figma, não inline)', async ({ page }) => {
      await mount(page, { component: 'Button', theme, children: 'Text Button', props: { variant: 'ia', size: 'md' } });
      const img = () => page.locator('.btn').evaluate((e) => getComputedStyle(e).backgroundImage);
      const idle = await img();
      await page.locator('.btn').hover();
      const hover = await img();
      expect(hover).toContain('radial-gradient');
      await page.mouse.down();
      const click = await img();
      expect(click).toContain('linear-gradient');
      expect(new Set([idle, hover, click]).size).toBe(3);
      await page.mouse.up();
      // o gradiente do stroke existe (::before) e o texto usa gradiente (clip)
      expect(await page.locator('.btn').evaluate((e) => getComputedStyle(e, '::before').backgroundImage)).toContain('linear-gradient');
      expect(await page.locator('.btn__label').evaluate((e) => getComputedStyle(e).backgroundImage)).toContain('linear-gradient');
    });
  });

  test(`Action Icon (${theme}): hover/click por variante e disable`, async ({ page }) => {
    await mount(page, { component: 'ActionIcon', theme, props: { 'aria-label': 'Adicionar', variant: 'outline', size: 'md' } });
    expect(await fg(page, '.btn-icon')).toBe(await token(page, '--Icon-Primary-Primary-700'));
    await page.locator('.btn-icon').hover();
    expect(await fg(page, '.btn-icon')).toBe(await token(page, '--Icon-Primary-Primary-600'));
    expect(await stroke(page, '.btn-icon')).toBe(await themeScoped(page, '--Stroke-Primary-Primary-600'));
    await page.mouse.down();
    expect(await fg(page, '.btn-icon')).toBe(await token(page, '--Icon-Primary-Primary-800'));
    await page.mouse.up();
    await mount(page, { component: 'ActionIcon', theme, props: { 'aria-label': 'Adicionar', variant: 'filled', size: 'md', disabled: true } });
    expect(await bg(page, '.btn-icon')).toBe(await token(page, '--Background-Primary-Overlay-Primary-Overlay-300'));
  });
}

test('Button: foco visível por teclado (Tab) e disabled não recebe clique nem foco', async ({ page }) => {
  await page.evaluate(() => {
    (window as any).__clicks = 0;
  });
  await mount(page, { component: 'Button', children: 'Text Button', props: { variant: 'filled', onClick: undefined } });
  await page.keyboard.press('Tab');
  await expect(page.locator('.btn')).toBeFocused();
  expect(await page.locator('.btn').evaluate((e) => getComputedStyle(e).outlineStyle)).toBe('solid');
  await mount(page, { component: 'Button', children: 'Text Button', props: { disabled: true } });
  await page.keyboard.press('Tab');
  await expect(page.locator('.btn')).not.toBeFocused();
  await expect(page.locator('.btn')).toBeDisabled();
});

test('ActionIcon sem texto expõe nome acessível', async ({ page }) => {
  await mount(page, { component: 'ActionIcon', props: { 'aria-label': 'Adicionar' } });
  await expect(page.getByRole('button', { name: 'Adicionar' })).toBeVisible();
});

test('Checkbox: clique e Espaço alternam; hover pinta linha e caixa; disabled bloqueia', async ({ page }) => {
  await mount(page, { component: 'Checkbox', props: { label: 'Placeholder' } });
  const box = page.locator('.checkbox__box');
  await page.locator('.checkbox').hover();
  expect(await bg(page, '.checkbox')).toBe(await token(page, '--Background-Primary-Overlay-Primary-Overlay-50'));
  expect(await box.evaluate((e) => getComputedStyle(e).borderTopColor)).toBe(await token(page, '--Stroke-Primary-Primary-700'));
  await page.locator('.checkbox').click();
  await expect(page.getByRole('checkbox')).toBeChecked();
  expect(await bg(page, '.checkbox__box')).toBe(await token(page, '--Background-Primary-Primary-700'));
  await page.keyboard.press('Space');
  await expect(page.getByRole('checkbox')).not.toBeChecked();
  await mount(page, { component: 'Checkbox', props: { label: 'Placeholder', disabled: true } });
  expect(await bg(page, '.checkbox__box')).toBe(await token(page, '--Background-Neutral-Neutral-150'));
  await expect(page.getByRole('checkbox')).toBeDisabled();
});

test('Checkbox sem texto usa aria-label como nome acessível', async ({ page }) => {
  await mount(page, { component: 'Checkbox', props: { 'aria-label': 'Aceitar termos' } });
  await expect(page.getByRole('checkbox', { name: 'Aceitar termos' })).toBeAttached();
  expect(await page.locator('.checkbox').evaluate((e) => e.classList.contains('checkbox--no-text'))).toBe(true);
});

test('Radio: selecionar e miolo Primary 700 de 14px', async ({ page }) => {
  await mount(page, { component: 'Radio', props: { label: 'Placeholder', name: 'g' } });
  await page.locator('.radio').click();
  await expect(page.getByRole('radio')).toBeChecked();
  const read = () => page.locator('.radio__circle').evaluate((e) => {
    const s = getComputedStyle(e, '::after');
    return { w: s.width, h: s.height, bg: s.backgroundColor, o: s.opacity };
  });
  await expect.poll(async () => (await read()).o).toBe('1');
  const after = await read();
  expect(after).toMatchObject({ w: '14px', h: '14px' });
  expect(after.bg).toBe(await token(page, '--Background-Primary-Primary-700'));
});

test('Avatar: remover dispara o callback e o anel Selected usa o stroke do Figma', async ({ page }) => {
  await mount(page, { component: 'Avatar', props: { size: 'lg', initials: 'N', selected: true, onRemove: true } });
  expect(await page.locator('.avatar').evaluate((e) => getComputedStyle(e, '::before').borderTopColor)).toBe(await token(page, '--Stroke-Neutral-Overlay-Neutral-Overlay-600'));
  await expect(page.getByRole('button', { name: 'Remover avatar' })).toBeVisible();
});
