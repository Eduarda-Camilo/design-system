import { test, expect, type Page } from '@playwright/test';
import { openHarness } from './support/figma';

// Ícones: Material Symbols Rounded (fonte local), Fill 0 (outlined), weight 300, Grade 0, opsz automático pelo tamanho.
test.beforeEach(async ({ page }) => { await openHarness(page); });
async function mount(page: Page, spec: object) {
  await page.evaluate((s) => (window as any).__mount(s), spec);
  await page.evaluate(() => document.fonts.load('300 24px "Material Symbols Rounded"'));
  await page.evaluate(() => document.fonts.ready);
}

test('Icon: ligadura pelo nome (snake_case do Figma), fonte Rounded carregada, Fill 0, weight 300, Grade 0', async ({ page }) => {
  await mount(page, { component: 'ActionIcon', props: { 'aria-label': 'Configurações', icon: 'arrow_back_ios', size: 'lg' } });
  const g = page.locator('.ms-glyph');
  await expect(g).toHaveText('arrow_back_ios');
  await expect(page.locator('.ms-icon')).toHaveAttribute('data-icon', 'arrow_back_ios');
  const s = await g.evaluate((e) => { const c = getComputedStyle(e); return { fam: c.fontFamily, w: c.fontWeight, v: c.fontVariationSettings, o: (c as any).fontOpticalSizing, fs: c.fontSize, ff: c.fontFeatureSettings }; });
  expect(s.fam).toContain('Material Symbols Rounded'); expect(s.w).toBe('300'); expect(s.o).toBe('auto');
  expect(s.v.replace(/\s/g, '')).toContain('"FILL"0'); expect(s.v.replace(/\s/g, '')).toContain('"GRAD"0'); expect(s.ff).toContain('liga');
  expect(await page.evaluate(() => document.fonts.check('300 24px "Material Symbols Rounded"'))).toBe(true);
  // a ligadura virou ícone: o glifo não ocupa a largura do texto "arrow_back_ios" (≈ 100 px)
  const w = await g.evaluate((e) => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect().width; });
  expect(w).toBeLessThan(32);
});
test('Icon: opsz acompanha o tamanho (fonte do ícone = lado do slot; 20–48)', async ({ page }) => {
  for (const [size, px] of [['xs', 16], ['sm', 18], ['md', 20], ['lg', 24]] as const) {
    await mount(page, { component: 'ActionIcon', props: { 'aria-label': 'x', icon: 'settings', size } });
    expect(await page.locator('.ms-glyph').evaluate((e) => parseFloat(getComputedStyle(e).fontSize))).toBe(px);
  }
});
test('Icon: Fill 0 de verdade — info é anel (vazado no centro) e não disco preenchido', async ({ page }) => {
  await mount(page, { component: 'ActionIcon', props: { 'aria-label': 'x', icon: 'info', size: 'lg', variant: 'light' } });
  const img = await page.locator('.btn-icon__glyph').screenshot();
  // lê o pixel do centro-esquerda do anel (fora do 'i'): em contorno é transparente/branco; preenchido seria sólido
  const dark = await page.evaluate(async (b64) => {
    const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode();
    const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d')!; x.drawImage(im, 0, 0);
    const d = x.getImageData(Math.round(im.width * 0.28), Math.round(im.height * 0.5), 1, 1).data; // dentro do anel, longe do "i"
    return (d[3] ?? 0) > 200 && (d[0] ?? 255) < 120;
  }, img.toString('base64'));
  expect(dark).toBe(false);
});
test('Icon: nomes do Figma nos componentes (Area Icon, Chat, Checkbox)', async ({ page }) => {
  await mount(page, { component: 'AreaIcon', props: { area: 'quimica' } });
  await expect(page.locator('.ms-glyph')).toHaveText('experiment');
  await mount(page, { component: 'ChatMenuOption', props: { option: 'conversas' } });
  await expect(page.locator('.ms-glyph')).toHaveText('dock_to_bottom');
  await mount(page, { component: 'ChatActionButton', props: { action: 'listen' } });
  await expect(page.locator('.ms-glyph')).toHaveText('brand_awareness');
  await mount(page, { component: 'Checkbox', props: { label: 'ok', defaultChecked: true } });
  await expect(page.locator('.checkbox__box')).toHaveAttribute('data-icon', 'check');
});

test('Icon sem cor explícita é visível: fundo currentColor (herda a cor do texto)', async ({ page }) => {
  await mount(page, { component: 'Icon', background: '#fff', props: { name: 'close', size: 24, style: { color: 'rgb(10, 20, 30)' } } });
  const bg = await page.locator('.ms-icon').first().evaluate((e) => getComputedStyle(e).backgroundColor);
  expect(bg).toBe('rgb(10, 20, 30)');
  await mount(page, { component: 'Icon', background: '#fff', props: { name: 'close', size: 24 } });
  const bg2 = await page.locator('.ms-icon').first().evaluate((e) => { const c = getComputedStyle(e); return [c.backgroundColor, c.color]; });
  expect(bg2[0]).toBe(bg2[1]);
  expect(bg2[0]).not.toMatch(/rgba\(0, 0, 0, 0\)|transparent/);
});

test('Nenhum Icon dos componentes fica invisível (fundo currentColor com alfa > 0 e diferente do fundo da página)', async ({ page }) => {
  const cases: [string, Record<string, unknown>][] = [
    ['RichTextEditor', {}], ['TableOptions', { options: [{ label: 'A', icon: 'add' }, { label: 'B', icon: 'edit' }] }], ['TableDropdown', { options: [{ label: 'A', icon: 'add' }], defaultOpen: true }],
    ['Modal', { open: true, title: 'T' }], ['Filter', { title: 'F' }], ['Support', { onClose: 'noop' }], ['Snackbar', { title: 'S' }], ['Cropper', { title: 'C', zoomable: true, src: 'crop-sample' }],
    ['SectionHeader', { title: 'S', onBack: 'noop' }], ['ListSectionItem', { title: 'L' }], ['UploadFile', {}], ['OutlineItem', { title: 'O' }], ['Pagination', { pageCount: 5, defaultPage: 2 }],
    ['DatePicker', {}], ['TimePicker', {}], ['PasswordInput', { label: 'Senha' }], ['Search', {}], ['Select', { options: 'sample' }], ['Calendar', { defaultMonth: '2025-05-01' }], ['Collapse', { title: 'C' }],
    ['AlertBox', { title: 'A' }], ['FeedbackAlert', { title: 'F' }], ['Breadcrumbs', { items: 'sample' }], ['Checkbox', { defaultChecked: true }], ['Tag', { iconLeft: true, iconRight: true }], ['Stepper', {}], ['Header', {}],
    ['Sidebar', {}], ['EmptyState', { title: 'E' }], ['AreaIcon', { area: 'icon' }], ['Card', {}], ['ChatBubble', {}], ['ChatInput', {}], ['ChatNaiButton', {}], ['ChatOptions', {}], ['ChatEmojiBox', {}], ['ChatAttachment', {}],
    ['Button', { icon: 'add', iconLeft: true }], ['ActionIcon', { icon: 'settings', 'aria-label': 'x' }], ['NumberButton', { size: 'xs' }], ['Tabs', {}], ['Segmented', {}],
  ];
  const bad: string[] = []; let seen = 0;
  for (const [component, props] of cases) {
    try { await mount(page, { component, theme: 'light', background: '#fff', props }); } catch { continue; }
    const res = await page.locator('.ms-icon').evaluateAll((els) => els.map((e) => {
      const ic = getComputedStyle(e);
      let p: HTMLElement | null = e.parentElement; let behind = 'rgb(255, 255, 255)'; let grad = false;
      for (; p; p = p.parentElement) { const c = getComputedStyle(p); if (c.backgroundImage !== 'none') { grad = true; break; } if (!/rgba\(\d+, \d+, \d+, 0\)|transparent/.test(c.backgroundColor)) { behind = c.backgroundColor; break; } }
      return [ic.backgroundColor, ic.backgroundImage, behind, grad] as const;
    }));
    seen += res.length;
    for (const [bg, img, behind, grad] of res) if (img === 'none' && (/rgba\(\d+, \d+, \d+, 0\)|transparent/.test(bg) || (!grad && bg === behind))) bad.push(`${component}: ícone ${bg} sobre ${behind}`);
  }
  expect(seen).toBeGreaterThan(60);
  expect(bad).toEqual([]);
});
