import type { HTMLAttributes } from 'react';

export interface ThemeProps extends HTMLAttributes<HTMLDivElement> {
  /** Tema dos tokens: Light (padrão) ou Dark. */
  mode?: 'light' | 'dark';
}

/** Escopa os tokens de cor em um subtree via data-theme (use no <html> para o app inteiro). */
export function Theme({ mode = 'light', ...rest }: ThemeProps) {
  return <div data-theme={mode} {...rest} />;
}
