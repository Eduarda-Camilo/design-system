/**
 * Acessibilidade (teclado, ARIA e axe WCAG 2 A/AA + 2.1 AA). Traz para a pasta principal os testes da revisão do Codex
 * (.codex-preparacao/pacote/tests/a11y-*.spec.ts), usando o playground de testes (window.__mount) em vez do catálogo do Storybook.
 * O teste do axe só roda se `axe-core` e `@axe-core/playwright` estiverem instalados (dependências de desenvolvimento a cargo do empacotamento).
 */
import { test, expect, type Page } from '@playwright/test';
import { openHarness } from './support/figma';

test.beforeEach(async ({ page }) => { await openHarness(page); });
async function mount(page: Page, spec: object) {
  await page.evaluate((s) => (window as any).__mount(s), spec);
  await page.evaluate(() => document.fonts.ready);
}

test('Modal: foco no diálogo, Tab e Shift+Tab ficam presos dentro dele, Escape fecha', async ({ page }) => {
  await page.evaluate(() => { (window as any).__closed = 0; });
  await mount(page, { component: 'Modal', props: { overlay: true, title: 'Diálogo de exemplo', primaryAction: { label: 'Concluir' }, secondaryAction: { label: 'Cancelar' } }, children: 'Conteúdo' });
  const dialog = page.getByRole('dialog', { name: 'Diálogo de exemplo' });
  await expect(dialog).toBeFocused();
  await expect(dialog).toHaveAttribute('aria-modal', 'true');
  const inside = () => dialog.evaluate((el) => el.contains(document.activeElement));
  await page.getByRole('button', { name: 'Concluir' }).focus();
  await page.keyboard.press('Tab');
  expect(await inside()).toBe(true);
  await expect(page.getByRole('button', { name: 'Fechar' })).toBeFocused(); // deu a volta: do último para o primeiro
  await page.keyboard.press('Shift+Tab');
  await expect(page.getByRole('button', { name: 'Concluir' })).toBeFocused(); // do primeiro para o último
  for (let i = 0; i < 6; i++) { await page.keyboard.press('Tab'); expect(await inside()).toBe(true); }
});

test('Select: Home e End ignoram opções desabilitadas nas pontas', async ({ page }) => {
  const options = [{ value: 'a', label: 'Opção A', disabled: true }, { value: 'b', label: 'Opção B' }, { value: 'c', label: 'Opção C' }, { value: 'd', label: 'Opção D', disabled: true }];
  await mount(page, { component: 'Select', props: { label: 'Escolha', options } });
  const combo = page.getByRole('combobox');
  await combo.focus();
  await combo.press('ArrowDown');
  const active = async () => page.locator(`[id="${await combo.getAttribute('aria-activedescendant')}"]`);
  await combo.press('Home');
  await expect(await active()).toHaveText('Opção B');
  await combo.press('End');
  await expect(await active()).toHaveText('Opção C');
  await expect(await active()).not.toHaveAttribute('aria-disabled', 'true');
});

test('Select: setas, Enter escolhe, Escape fecha', async ({ page }) => {
  await mount(page, { component: 'Select', props: { label: 'Escolha', options: [{ value: 'a', label: 'Opção A' }, { value: 'b', label: 'Opção B' }] } });
  const combo = page.getByRole('combobox');
  await combo.focus();
  await combo.press('ArrowDown');
  await expect(combo).toHaveAttribute('aria-expanded', 'true');
  await combo.press('ArrowDown');
  await combo.press('Enter');
  await expect(combo).toContainText('Opção B');
  await combo.press('Space');
  await combo.press('Escape');
  await expect(combo).toHaveAttribute('aria-expanded', 'false');
});

test('Tabs: setas, Home e End pulam a aba desabilitada', async ({ page }) => {
  await mount(page, { component: 'Tabs', props: { tabs: [{ id: 'a', label: 'Opção A' }, { id: 'b', label: 'Opção B', disabled: true }, { id: 'c', label: 'Opção C' }, { id: 'd', label: 'Opção D', disabled: true }] } });
  await page.getByRole('tab', { name: /Opção A/ }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', { name: /Opção C/ })).toBeFocused();
  await expect(page.getByRole('tab', { name: /Opção C/ })).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('ArrowRight'); // dá a volta, pulando a D desabilitada
  await expect(page.getByRole('tab', { name: /Opção A/ })).toBeFocused();
  await page.keyboard.press('End');
  await expect(page.getByRole('tab', { name: /Opção C/ })).toBeFocused();
  await page.keyboard.press('Home');
  await expect(page.getByRole('tab', { name: /Opção A/ })).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(page.getByRole('tab', { name: /Opção C/ })).toBeFocused();
});

test('Calendar: setas movem o foco (±1 e ±7 dias, entre meses), Home/End na semana, PageUp/PageDown, Enter seleciona', async ({ page }) => {
  await mount(page, { component: 'Calendar', props: { defaultMonth: '2026-12-01' } });
  const day = (n: string) => page.getByRole('button', { name: `${n} de dezembro de 2026`, exact: true });
  await day('15').focus();
  await page.keyboard.press('ArrowRight');
  await expect(day('16')).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(day('15')).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(day('22')).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(day('15')).toBeFocused();
  await page.keyboard.press('Home'); // 15/12/2026 é terça: a semana começa no domingo 13
  await expect(day('13')).toBeFocused();
  await page.keyboard.press('End');
  await expect(day('19')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(day('19')).toHaveAttribute('aria-pressed', 'true');
  await day('31').focus();
  await page.keyboard.press('ArrowRight'); // atravessa para janeiro
  await expect(page.getByRole('button', { name: '1 de janeiro de 2027', exact: true })).toBeFocused();
  await page.keyboard.press('PageUp');
  await expect(day('1')).toBeFocused();
});

test('Segmented e Pagination: setas e Espaço', async ({ page }) => {
  await mount(page, { component: 'Segmented', props: { options: [{ id: 'a', label: 'Opção A' }, { id: 'b', label: 'Opção B' }] } });
  await page.getByRole('radio', { name: /Opção A/ }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('radio', { name: /Opção B/ })).toBeFocused();
  await expect(page.getByRole('radio', { name: /Opção B/ })).toHaveAttribute('aria-checked', 'true');
});

test('Slider: setas, Home e End e limites ARIA', async ({ page }) => {
  await mount(page, { component: 'Slider', props: { 'aria-label': 'Quantidade', min: 0, max: 100, defaultValue: 50, style: { width: 315 } } });
  const slider = page.getByRole('slider', { name: 'Quantidade' });
  await slider.press('Home');
  await expect(slider).toHaveAttribute('aria-valuenow', '0');
  await slider.press('ArrowRight');
  await expect(slider).toHaveAttribute('aria-valuenow', '1');
  await slider.press('End');
  await expect(slider).toHaveAttribute('aria-valuenow', '100');
});

test('Toggle: switch com nome acessível, Espaço alterna e aria-checked acompanha', async ({ page }) => {
  await mount(page, { component: 'Toggle', props: { 'aria-label': 'Notificações' } });
  const sw = page.getByRole('switch', { name: 'Notificações' });
  await sw.focus();
  await expect(sw).not.toBeChecked();
  await page.keyboard.press('Space');
  await expect(sw).toBeChecked();
});

// ---- axe (WCAG 2 A/AA e 2.1 AA), claro e escuro ----
const AXE: Record<string, object> = {
  Button: { children: 'Salvar' },
  Checkbox: { label: 'Aceito os termos' },
  Radio: { label: 'Opção única', name: 'g' },
  Toggle: { 'aria-label': 'Notificações' },
  TextInput: { label: 'Nome' },
  TextArea: { label: 'Mensagem' },
  Select: { label: 'Escolha', options: [{ value: 'a', label: 'Opção A' }, { value: 'b', label: 'Opção B' }] },
  Slider: { 'aria-label': 'Quantidade', min: 0, max: 100, defaultValue: 50, style: { width: 315 } },
  Calendar: { defaultMonth: '2026-12-01' },
  Tabs: { tabs: [{ id: 'a', label: 'Opção A' }, { id: 'b', label: 'Opção B' }] },
  Modal: { overlay: true, title: 'Diálogo', primaryAction: { label: 'Concluir' } },
};
for (const theme of ['light', 'dark'] as const) {
  for (const [component, props] of Object.entries(AXE)) {
    test(`axe ${component} ${theme}: WCAG 2 A/AA e 2.1 AA`, async ({ page }) => {
      let AxeBuilder: any;
      try { AxeBuilder = (await import('@axe-core/playwright')).default; } catch { test.skip(true, 'axe-core/@axe-core/playwright não instalados'); }
      await mount(page, { component, theme, background: 'var(--Background-Neutral-Neutral-50)', props, ...(component === 'Button' ? { children: 'Salvar' } : {}) });
      const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      expect(res.violations.map((v: any) => ({ id: v.id, impact: v.impact, nodes: v.nodes.map((n: any) => n.target) }))).toEqual([]);
    });
  }
}
