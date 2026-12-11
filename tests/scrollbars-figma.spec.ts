/**
 * Scroll Bars (Figma 6104:5258): barra de 4px, track Neutral Overlay 50, thumb Neutral Overlay 350.
 * Amostra pixels da captura do Figma e do ScrollArea React nas mesmas coordenadas do quadro (317x341).
 */
import { test, expect } from '@playwright/test';
import { readPng, pixel, rgb, openHarness } from './support/figma';

const figma = readPng('docs/scrollbars/figma/6104-5258-light.png');
const bg = pixel(figma, 8, 8);
const near = (a: number[], b: number[], t = 6) => a.every((v, i) => Math.abs(v - b[i]) <= t);

async function shoot(page: import('@playwright/test').Page, orientation: 'vertical' | 'horizontal') {
  const vertical = orientation === 'vertical';
  await page.evaluate((s) => (window as any).__mount(s), {
    component: 'ScrollArea', theme: 'light', background: rgb(bg), padding: 20,
    props: {
      orientation,
      style: vertical ? { width: 4, height: 276 } : { width: 277, height: 4 },
      dangerouslySetInnerHTML: { __html: vertical ? '<div style="width:1px;height:1270px"></div>' : '<div style="height:1px;width:1258px"></div>' },
    },
  });
  if (!vertical) await page.locator('.scrollbar').evaluate((e) => { e.scrollLeft = e.scrollWidth; });
  const buf = await page.locator('#stage').screenshot({ type: 'png' });
  const { PNG } = await import('pngjs');
  return PNG.sync.read(buf);
}

test('barra vertical: largura 4px e cores de track/thumb iguais ao Figma', async ({ page }) => {
  await openHarness(page);
  const code = await shoot(page, 'vertical');
  const w = await page.locator('.scrollbar').evaluate((e: HTMLElement) => e.offsetWidth - e.clientWidth);
  expect(w).toBe(4);
  // thumb (topo) e track (meio) no mesmo x/y do quadro do Figma
  expect(near(pixel(code, 22, 50), pixel(figma, 22, 50))).toBe(true);
  expect(near(pixel(code, 22, 200), pixel(figma, 22, 200))).toBe(true);
  // fora da barra = fundo
  expect(near(pixel(code, 40, 100), [...bg])).toBe(true);
});

test('barra horizontal: altura 4px e cores iguais ao Figma (rolada até o fim)', async ({ page }) => {
  await openHarness(page);
  const code = await shoot(page, 'horizontal');
  const h = await page.locator('.scrollbar').evaluate((e: HTMLElement) => e.offsetHeight - e.clientHeight);
  expect(h).toBe(4);
  // Figma: barra em y≈318, thumb à direita (x≈260), track à esquerda (x≈100); no render a barra está em y≈22
  expect(near(pixel(code, 260, 22), pixel(figma, 260, 318))).toBe(true);
  expect(near(pixel(code, 100, 22), pixel(figma, 100, 318))).toBe(true);
});
