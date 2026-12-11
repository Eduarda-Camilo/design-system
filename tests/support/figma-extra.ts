import type { Page } from '@playwright/test';
import { PNG } from 'pngjs';
import { type HarnessSpec, openHarness } from './figma';

/** Caso comparável: uma variante do Figma (caixa dentro da captura) × o componente React montado no harness. */
export interface ExtraCase {
  name: string;
  box: [number, number, number, number];
  spec: HarnessSpec;
  /** Seletor (dentro de #stage) em que :hover é forçado via CDP. */
  hover?: string;
  /** Seletor (dentro de #stage) em que :hover + :active são forçados via CDP. */
  active?: string;
  /** Interação extra antes do screenshot (foco, digitação…). */
  pre?: (page: Page) => Promise<void>;
  /** Viewport da página (componentes mais largos que 900px). */
  viewport?: { width: number; height: number };
  /** Regiões (relativas à caixa) com conteúdo fora do escopo do componente (fotos, avatares): copiadas do Figma antes de comparar. */
  mask?: Array<[number, number, number, number]>;
}

export const luminance = (c: [number, number, number]) => (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255;

export function parseLines(lines: string) {
  return lines.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => {
    const p = l.split('|');
    const [x, y, w, h] = p.slice(-4).map(Number);
    return { variant: p.slice(0, -4).join('|'), x, y, w, h };
  });
}

/** `Size=XS, State=Hover` → { Size: 'XS', State: 'Hover' } */
export function props(variant: string): Record<string, string> {
  return Object.fromEntries(variant.split(',').map((s) => s.trim().split('=')).filter((p) => p.length === 2) as [string, string][]);
}

/** Monta, aplica estados reais (CDP / foco / digitação) e devolve o screenshot do palco. */
export async function renderExtra(page: Page, c: ExtraCase, background: string): Promise<PNG> {
  // Página nova por caso: componentes não controlados (Toggle, Search, Calendar…) mantêm estado entre montagens do mesmo tipo.
  await page.setViewportSize(c.viewport ?? { width: 900, height: 700 });
  await openHarness(page);
  await page.evaluate((s) => (window as any).__mount(s), { ...c.spec, background });
  await page.evaluate(() => document.fonts.ready);
  if (c.pre) await c.pre(page);
  const cdp = await page.context().newCDPSession(page);
  try {
    await cdp.send('DOM.enable');
    await cdp.send('CSS.enable');
    for (const [sel, pseudo] of [[c.hover, ['hover']], [c.active, ['hover', 'active']]] as const) {
      if (!sel) continue;
      const { root } = await cdp.send('DOM.getDocument');
      const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector: `#stage ${sel}` });
      if (!nodeId) throw new Error(`seletor de estado não encontrado: ${sel}`);
      await cdp.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: [...pseudo] });
    }
    const buf = await page.locator('#stage').screenshot({ type: 'png' });
    return PNG.sync.read(buf);
  } finally {
    await cdp.detach();
  }
}
