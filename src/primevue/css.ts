import generated from './tokens.generated.json';

const tokens = generated;

type Flat = Record<string, string>;
const type = tokens.typography as Flat;

/** Glifo Material Symbols Rounded (peso 300, Fill 0) desenhado por ::before/::after. */
const glyph = (name: string, size: number) =>
  `content:'${name}';font-family:'Material Symbols Rounded',sans-serif;font-weight:300;font-style:normal;font-size:${size}px;line-height:1;letter-spacing:normal;text-transform:none;white-space:nowrap;direction:ltr;font-feature-settings:'liga';font-variation-settings:'FILL' 0,'GRAD' 0;font-optical-sizing:auto;-webkit-font-smoothing:antialiased`;

/** Fonte e tipografia de base. */
export function dsGlobalCss(): string {
  return `:root{--p-font-family:'${type['Family-Plain']}',sans-serif}:where(body){font-family:var(--p-font-family)}.p-component{font-family:var(--p-font-family);font-size:${type['Body-S-Size']};line-height:${type['Body-S-Line']}}`;
}

/** Troca os SVGs embutidos do PrimeVue por Material Symbols (exige a fonte carregada no app). */
export function dsIconCss(): string {
  const hide = (selector: string) => `${selector}{display:none}`;
  return [
    // Select / MultiSelect: seta 18px na cor primária, gira ao abrir (igual ao DS)
    hide('.p-select-dropdown .p-icon,.p-multiselect-dropdown .p-icon'),
    `.p-select-dropdown::after,.p-multiselect-dropdown::after{${glyph('keyboard_arrow_down', 18)};color:var(--p-ds-icon-primary);transition:transform .2s}`,
    `.p-select-open .p-select-dropdown::after,.p-multiselect-open .p-multiselect-dropdown::after{transform:rotate(180deg)}`,
    // Breadcrumb: separador 12px; o item atual em negrito
    `.p-breadcrumb-separator{display:flex;align-items:center}`,
    hide('.p-breadcrumb-separator .p-icon'),
    `.p-breadcrumb-separator::after{${glyph('chevron_right', 12)};color:var(--p-text-muted-color)}`,
    `.p-breadcrumb-item:last-child .p-breadcrumb-item-link{font-weight:${type['Weight-Bold']};color:var(--p-text-hover-color);cursor:default}`,
    // Dialog e Toast: botão de fechar simples, 24px
    `.p-dialog-close-button.p-button.p-button-icon-only,.p-toast-close-button.p-button.p-button-icon-only,.p-toast-close-button{width:24px;height:24px;padding:0;border:none;background:transparent;box-shadow:none;border-radius:4px}`,
    `.p-dialog-close-button.p-button.p-button-icon-only{color:var(--p-form-field-icon-color)}.p-toast-close-button{color:var(--p-navigation-item-icon-color)}`,
    hide('.p-dialog-close-button .p-icon,.p-toast-close-button .p-icon,.p-dialog-close-button .p-button-icon'),
    `.p-dialog-close-button.p-button.p-button-icon-only::after,.p-toast-close-button.p-button.p-button-icon-only::after,.p-toast-close-button::after{${glyph('close', 24)};visibility:visible;width:auto}`,
    // Checkbox marcado
    hide('.p-checkbox-box .p-icon'),
    `.p-checkbox-checked .p-checkbox-box::after{${glyph('check', 16)};color:var(--p-primary-contrast-color)}`,
  ].join('\n');
}

const toastSeverity = { info: ['info', 'info'], success: ['success', 'check_circle'], warn: ['warn', 'warning'], error: ['danger', 'cancel'] } as const;

/** Toast do DS: selo colorido por severidade e o degradê radial de fundo (Snackbar do Figma). */
export function dsToastCss(): string {
  const rules = [
    `.p-toast-message{position:relative;overflow:hidden}`,
    `.p-toast-message-content{position:relative;align-items:center}`,
    `.p-toast-message::before{content:'';position:absolute;width:462px;height:462px;left:-46px;top:-420px;border-radius:50%;pointer-events:none;background:radial-gradient(closest-side,var(--sev-icon),transparent);opacity:.12}`,
    hideIcon(),
    `.p-toast-message-content::before{display:flex;align-items:center;justify-content:center;flex-shrink:0;box-sizing:border-box;width:32px;height:32px;border-radius:50%;background:var(--sev-tint);color:var(--sev-icon)}`,
  ];
  for (const [severity, [token, symbol]] of Object.entries(toastSeverity)) {
    rules.push(
      `.p-toast-message-${severity}{--sev-icon:var(--p-ds-severity-${token}-icon);--sev-tint:var(--p-ds-severity-${token}-tint)}`,
      `.p-toast-message-${severity} .p-toast-message-content::before{${glyph(symbol, 24)}}`,
    );
  }
  return rules.join('\n');
}
const hideIcon = () => `.p-toast-message-content .p-toast-message-icon{display:none}`;

export const dsCss = (icons: boolean) => () => [dsGlobalCss(), icons ? dsIconCss() : '', dsToastCss()].join('\n');
