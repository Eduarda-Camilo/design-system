import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { PNG } from 'pngjs';
import type { Page } from '@playwright/test';

export const ROOT = resolve(import.meta.dirname, '..', '..');
export const OUT = join(ROOT, 'test-results', 'figma');

export const readPng = (rel: string) => PNG.sync.read(readFileSync(join(ROOT, rel)));
export const readJson = (rel: string) => JSON.parse(readFileSync(join(ROOT, rel), 'utf8').replace(/^\uFEFF/, ''));

export function crop(src: PNG, x: number, y: number, w: number, h: number): PNG {
  const out = new PNG({ width: w, height: h });
  PNG.bitblt(src, out, Math.max(0, x), Math.max(0, y), w, h, 0, 0);
  return out;
}

export function pixel(src: PNG, x: number, y: number): [number, number, number] {
  const o = (src.width * y + x) * 4;
  return [src.data[o], src.data[o + 1], src.data[o + 2]];
}
export const rgb = (c: [number, number, number]) => `rgb(${c[0]},${c[1]},${c[2]})`;

export interface Metrics {
  /** % de pixels cujo desvio médio de canal RGB é maior que a tolerância (24/255). */
  pct: number;
  meanAbsDiff: number;
  figmaSize: string;
  codeSize: string;
  /** Diferença absoluta de largura/altura entre o recorte do Figma e o render. */
  dw: number;
  dh: number;
}

/** Compara o recorte do Figma com o render do código e grava a tira Figma | Código | Diff. */
export function compare(figma: PNG, code: PNG, stripPath?: string, tol = 24): Metrics {
  const W = Math.max(figma.width, code.width);
  const H = Math.max(figma.height, code.height);
  const at = (p: PNG, x: number, y: number): [number, number, number, number] => {
    if (x >= p.width || y >= p.height) return [255, 0, 255, 255]; // fora da imagem = magenta (conta como diferença)
    const o = (p.width * y + x) * 4;
    return [p.data[o], p.data[o + 1], p.data[o + 2], p.data[o + 3]];
  };
  const gap = 4;
  const strip = new PNG({ width: W * 3 + gap * 2, height: H });
  let sum = 0;
  let bad = 0;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const a = at(figma, x, y);
      const b = at(code, x, y);
      const d = (Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2])) / 3;
      sum += d;
      if (d > tol) bad++;
      const put = (ox: number, c: number[]) => {
        const o = (strip.width * y + ox + x) * 4;
        strip.data[o] = c[0]; strip.data[o + 1] = c[1]; strip.data[o + 2] = c[2]; strip.data[o + 3] = 255;
      };
      put(0, a);
      put(W + gap, b);
      const v = Math.min(255, d * 4);
      put((W + gap) * 2, [v, 0, 255 - v]);
    }
  }
  if (stripPath) {
    mkdirSync(join(stripPath, '..'), { recursive: true });
    writeFileSync(stripPath, PNG.sync.write(strip));
  }
  const n = W * H;
  return {
    pct: +((bad / n) * 100).toFixed(2),
    meanAbsDiff: +(sum / n).toFixed(3),
    figmaSize: `${figma.width}x${figma.height}`,
    codeSize: `${code.width}x${code.height}`,
    dw: Math.abs(figma.width - code.width),
    dh: Math.abs(figma.height - code.height),
  };
}

export interface HarnessSpec {
  component: string;
  props?: Record<string, unknown>;
  children?: string;
  theme?: 'light' | 'dark';
  background?: string;
  width?: number;
  padding?: number;
}

export async function openHarness(page: Page) {
  await page.goto('/harness.html');
  // na partida a frio o Vite pode recarregar a página (otimização de dependências): espera o __mount existir de novo
  await page.waitForFunction(() => (window as any).__ready === true && typeof (window as any).__mount === 'function');
  await page.evaluate(() => document.fonts.ready);
}

export type ForcedState = 'hover' | 'active' | undefined;

/** Monta o componente, força o estado real via CDP e devolve o screenshot do palco. */
export async function renderCase(page: Page, spec: HarnessSpec, forced?: ForcedState): Promise<PNG> {
  await page.waitForFunction(() => typeof (window as any).__mount === 'function');
  await page.evaluate((s) => (window as any).__mount(s), spec);
  await page.evaluate(() => document.fonts.ready);
  const cdp = await page.context().newCDPSession(page);
  try {
    await cdp.send('DOM.enable');
    await cdp.send('CSS.enable');
    if (forced) {
      const { root } = await cdp.send('DOM.getDocument');
      const { nodeId } = await cdp.send('DOM.querySelector', {
        nodeId: root.nodeId,
        selector: '#stage .btn, #stage .btn-icon, #stage .checkbox, #stage .radio, #stage .tag, #stage .avatar',
      });
      await cdp.send('CSS.forcePseudoState', {
        nodeId,
        forcedPseudoClasses: forced === 'hover' ? ['hover'] : ['hover', 'active'],
      });
    }
    const buf = await page.locator('#stage').screenshot({ type: 'png' });
    return PNG.sync.read(buf);
  } finally {
    await cdp.detach();
  }
}

export async function assertFont(page: Page) {
  const ok = await page.evaluate(async () => {
    await document.fonts.load('600 16px "Open Sans"');
    await document.fonts.load('400 14px "Open Sans"');
    return document.fonts.check('600 16px "Open Sans"') && document.fonts.check('400 14px "Open Sans"');
  });
  if (!ok) throw new Error('Open Sans não carregou: comparação com o Figma seria inválida.');
}
