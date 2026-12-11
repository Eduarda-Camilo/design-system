import { createElement, type CSSProperties, type ElementType } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const cache = new WeakMap<object, string>();

/**
 * Converte um componente de ícone (ex.: um componente <svg> próprio (os ícones do Material Symbols usam a fonte, ver `Icon`), ou qualquer componente que
 * renderize um <svg>) em `url("data:image/svg+xml,...")`. O CSS do DS pinta o ícone por máscara
 * (`mask: var(--btn-icon)`), então ele herda a cor do estado (currentColor) e, no Button IA, o gradiente do Figma.
 */
export function iconUrl(Icon: ElementType): string {
  const key = Icon as object;
  let url = cache.get(key);
  if (!url) {
    let svg = renderToStaticMarkup(createElement(Icon));
    if (!/xmlns=/.test(svg)) svg = svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
    // tamanho explícito: a máscara escala o desenho para o slot (24/20/18/16 px) via mask-size 100%
    if (!/\swidth=/.test(svg)) svg = svg.replace('<svg', '<svg width="24" height="24"');
    url = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
    cache.set(key, url);
  }
  return url;
}

/** Estilo inline que alimenta a máscara de um slot de ícone (`--btn-icon`). */
export function iconMaskStyle(Icon: ElementType, prop: '--btn-icon' | '--checkbox-icon' = '--btn-icon'): CSSProperties {
  return { [prop]: iconUrl(Icon) } as CSSProperties;
}
