import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';
import generated from './tokens.generated.json';
import { dsCss } from './css';

const tokens = generated;

type Flat = Record<string, string>;
export type DsVariant = 'default' | 'habilita';
export type DsMode = 'light' | 'dark';

export interface DsPresetOptions {
  /** `default` = tema padrão (primária laranja). `habilita` = tema Habilita (primária azul, secundária laranja). */
  variant?: DsVariant;
  /**
   * Troca os ícones SVG embutidos do PrimeVue (seta do Select, "x" do Dialog/Toast, check, separador do Breadcrumb, selo do Toast)
   * por Material Symbols via CSS. Exige a fonte `Material Symbols Rounded` carregada no app. Padrão: true.
   */
  icons?: boolean;
}

const STEPS = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'] as const;
type Scale = Record<(typeof STEPS)[number], string>;

// ---------- utilidades de cor ----------
const hex = (value: string) => {
  const m = value.trim().match(/^#([0-9a-f]{6})/i);
  if (!m) throw new Error(`Cor inesperada: ${value}`);
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const toHex = (rgb: number[]) =>
  '#' + rgb.map((c) => Math.round(c).toString(16).padStart(2, '0')).join('').toUpperCase();
const BLACK = [0, 0, 0];
const WHITE = [255, 255, 255];
const mix = (a: string, b: string | number[], ratio: number) => {
  const [x, y] = [hex(a), typeof b === 'string' ? hex(b) : b];
  return toHex(x.map((c, i) => c + (y[i] - c) * ratio));
};

/** Completa os passos que o Figma não define (ex.: 950 em Sucess/Warning/Danger/Info) interpolando os vizinhos. */
function scale(palette: Record<string, string>): Scale {
  const out: Record<string, string> = {};
  const known = STEPS.filter((s) => palette[s]);
  for (const step of STEPS) {
    if (palette[step]) {
      out[step] = palette[step];
      continue;
    }
    const n = Number(step);
    const lower = [...known].reverse().find((s) => Number(s) < n);
    const upper = known.find((s) => Number(s) > n);
    if (lower && upper) {
      const r = (n - Number(lower)) / (Number(upper) - Number(lower));
      out[step] = mix(palette[lower], palette[upper], r);
    } else if (lower) {
      out[step] = mix(palette[lower], BLACK, 0.35); // fim da escala: escurece o último passo definido
    } else {
      out[step] = mix(palette[upper!], WHITE, 0.35);
    }
  }
  return out as Scale;
}

// ---------- tokens efetivos por variante e modo (mesma cascata do CSS) ----------
function resolve(variant: DsVariant, mode: DsMode): Flat {
  const base: Flat = { ...(tokens[mode] as Flat) };
  if (variant === 'habilita') {
    // tema-habilita.css vem depois do CSS base: o bloco :root vence também no escuro, e o bloco escuro vence por último.
    Object.assign(base, tokens.habilita.light, mode === 'dark' ? tokens.habilita.dark : {});
  }
  return base;
}
function palettes(variant: DsVariant) {
  const p = tokens.primitives as unknown as Record<string, Record<string, string>>;
  const h = tokens.habilita.primitives as unknown as Record<string, Record<string, string>>;
  const pick = (name: string) => scale(variant === 'habilita' && h[name] ? h[name] : p[name]);
  return {
    primary: pick('Primary'),
    secondary: pick('Secondary'),
    success: pick('Sucess'),
    warning: pick('Warning'),
    danger: pick('Danger'),
    info: pick('Info'),
    neutral: scale(p.Neutral),
  };
}

/** Definição pura (sem depender do Aura). Útil para `definePreset(Aura, dsPresetDefinition())` quando o app já usa outro base. */
export function dsPresetDefinition(options: DsPresetOptions = {}) {
  const variant = options.variant ?? 'default';
  const pal = palettes(variant);
  const size = tokens.size as Flat;
  const type = tokens.typography as Flat;
  const sizeOf = (key: string) => {
    const v = size[key];
    if (!v) throw new Error(`Token de tamanho ausente: ${key}`);
    return v;
  };

  const scheme = (mode: DsMode) => {
    const t = resolve(variant, mode);
    const c = (key: string) => {
      const v = t[key];
      if (!v) throw new Error(`Token ausente (${mode}): ${key}`);
      return v;
    };
    const disabledText = (tokens.primitives as unknown as Record<string, Record<string, string>>).Neutral['400'];
    const sev = {
      info: { bg: c('Background-Semantic-Info-Info-600'), text: c('Text-Semantic-Info-Info-700'), icon: c('Icon-Semantic-Info-Info-700'), tint: c('Background-Semantic-Overlay-Info-Info-Overlay-100') },
      success: { bg: c('Background-Semantic-Sucess-Sucess-700'), text: c('Text-Semantic-Sucess-Sucess-700'), icon: c('Icon-Semantic-Sucess-Sucess-700'), tint: c('Background-Semantic-Overlay-Sucess-Sucess-Overlay-100') },
      warn: { bg: c('Background-Semantic-Warning-Warning-600'), text: c('Text-Semantic-Warning-Warning-700'), icon: c('Icon-Semantic-Warning-Warning-700'), tint: c('Background-Semantic-Overlay-Warning-Warning-Overlay-100') },
      danger: { bg: c('Background-Semantic-Danger-Danger-600'), text: c('Text-Semantic-Danger-Danger-700'), icon: c('Icon-Semantic-Danger-Danger-700'), tint: c('Background-Semantic-Overlay-Danger-Danger-Overlay-100') },
    };
    const surface = c('Background-Neutral-Neutral-50');
    const surfaceRaised = c('Background-Neutral-Neutral-100');
    const stroke = c('Stroke-Neutral-Neutral-150');
    const text = c('Text-Neutral-Neutral-900');
    const textStrong = c('Text-Neutral-Neutral-950');
    const hoverOverlay = c('Background-Neutral-Overlay-Neutral-Overlay-50');
    const dropShadow = `0 4px 12px ${c('Shadow-Neutral-Overlay-Neutral-Overlay-100')}`;
    const primaryOverlay = (n: number) => c(`Background-Primary-Overlay-Primary-Overlay-${n}`);
    const overlays = tokens.overlays as Flat;
    const holo =
      variant === 'habilita'
        ? { fillSec: overlays['Overlay-Info-300'], fillSecSoft: overlays['Overlay-Info-100'] }
        : { fillSec: c('Background-Secondary-Overlay-Secondary-Overlay-300'), fillSecSoft: c('Background-Secondary-Overlay-Secondary-Overlay-100') };
    return {
      t, c, sev, surface, surfaceRaised, stroke, text, textStrong, hoverOverlay, primaryOverlay, disabledText,
      semantic: {
        // Tokens próprios do DS (viram --p-ds-*): selos de severidade do Toast e preenchimentos do Holographic Gradients.
        ds: {
          icon: { primary: c('Icon-Primary-Primary-700') },
          severity: {
            info: { icon: sev.info.icon, tint: sev.info.tint },
            success: { icon: sev.success.icon, tint: sev.success.tint },
            warn: { icon: sev.warn.icon, tint: sev.warn.tint },
            danger: { icon: sev.danger.icon, tint: sev.danger.tint },
          },
          holo: { ...holo, fillPri: primaryOverlay(300), fillPriSoft: primaryOverlay(100) },
        },
        primary: {
          color: c('Background-Primary-Primary-700'),
          contrastColor: c('Text-Neutral-Light'),
          hoverColor: c('Background-Primary-Primary-600'),
          activeColor: c('Background-Primary-Primary-800'),
        },
        highlight: {
          background: primaryOverlay(100),
          focusBackground: primaryOverlay(300),
          color: c('Text-Primary-Primary-700'),
          focusColor: c('Text-Primary-Primary-800'),
        },
        mask: { background: c('Background-Neutral-Overlay-Neutral-Overlay-500'), color: textStrong },
        text: {
          color: text,
          hoverColor: textStrong,
          mutedColor: c('Text-Neutral-Neutral-700'),
          hoverMutedColor: c('Text-Neutral-Neutral-800'),
        },
        content: {
          background: surface,
          hoverBackground: hoverOverlay,
          borderColor: stroke,
          color: text,
          hoverColor: textStrong,
        },
        formField: {
          background: surface,
          disabledBackground: surfaceRaised,
          filledBackground: surfaceRaised,
          filledHoverBackground: c('Background-Neutral-Neutral-150'),
          filledFocusBackground: surface,
          borderColor: stroke,
          hoverBorderColor: c('Stroke-Neutral-Neutral-300'),
          focusBorderColor: c('Stroke-Primary-Primary-600'),
          invalidBorderColor: c('Stroke-Semantic-Danger-Danger-700'),
          color: text,
          disabledColor: disabledText,
          placeholderColor: text,
          invalidPlaceholderColor: sev.danger.text,
          floatLabelColor: c('Text-Neutral-Neutral-700'),
          floatLabelFocusColor: c('Text-Primary-Primary-700'),
          floatLabelActiveColor: c('Text-Neutral-Neutral-700'),
          floatLabelInvalidColor: sev.danger.text,
          iconColor: c('Icon-Neutral-Neutral-900'),
          shadow: 'none',
        },
        overlay: {
          select: { background: surface, borderColor: stroke, color: text, shadow: dropShadow },
          popover: { background: surface, borderColor: stroke, color: text, shadow: dropShadow },
          modal: { background: surface, borderColor: stroke, color: text, shadow: 'none' },
          navigation: { shadow: dropShadow },
        },
        list: {
          option: {
            focusBackground: primaryOverlay(100),
            selectedBackground: primaryOverlay(100),
            selectedFocusBackground: primaryOverlay(300),
            color: text,
            focusColor: textStrong,
            selectedColor: c('Text-Primary-Primary-700'),
            selectedFocusColor: c('Text-Primary-Primary-800'),
            icon: { color: c('Icon-Neutral-Neutral-700'), focusColor: c('Icon-Neutral-Neutral-900') },
          },
          optionGroup: { background: 'transparent', color: c('Text-Neutral-Neutral-700') },
        },
        navigation: {
          item: {
            focusBackground: primaryOverlay(100),
            activeBackground: primaryOverlay(100),
            color: text,
            focusColor: textStrong,
            activeColor: c('Text-Primary-Primary-700'),
            icon: { color: c('Icon-Neutral-Neutral-700'), focusColor: c('Icon-Neutral-Neutral-900'), activeColor: c('Icon-Primary-Primary-700') },
          },
          submenuLabel: { background: 'transparent', color: c('Text-Neutral-Neutral-700') },
          submenuIcon: { color: c('Icon-Neutral-Neutral-700'), focusColor: c('Icon-Neutral-Neutral-900'), activeColor: c('Icon-Primary-Primary-700') },
        },
      },
    };
  };
  const light = scheme('light');
  const dark = scheme('dark');

  /** Componentes: só o que o Aura não resolve sozinho a partir de primitive/semantic. */
  const component = (s: typeof light) => {
    const px = (key: string) => sizeOf(key);
    const stroke = (name: string) => s.c(name);
    return {
    button: {
      root: {
        borderRadius: px('Corner-XS'),
        paddingX: px('Spacing-M'),
        paddingY: px('Spacing-XS'),
        gap: px('Spacing-XXS'),
        iconOnlyWidth: '48px',
        label: { fontWeight: type['Weight-Semibold'] },
        sm: { fontSize: type['Body-XS-Size'], paddingX: px('Spacing-S'), paddingY: px('Spacing-XXS') },
        lg: { fontSize: type['Body-M-Size'], paddingX: px('Spacing-L'), paddingY: px('Spacing-S') },
      },
      // Altura fixa (56/48/40), sem borda (o contorno do outline é sombra interna), line-height e raio por tamanho, desabilitado em overlay.
      css: () => `
.p-button{box-sizing:border-box;height:48px;border:none;line-height:${type['Body-S-Line']};font-weight:${type['Weight-Semibold']};opacity:1}
.p-button-lg{height:56px;line-height:${type['Body-M-Line']}}
.p-button-sm{height:40px;border-radius:${px('Corner-XXS')};line-height:${type['Body-XS-Line']}}
.p-button-xs{height:32px;padding:${px('Spacing-XXS')} ${px('Spacing-XS')};gap:${px('Spacing-XXXS')};border-radius:${px('Corner-XXS')};font-size:${type['Body-XXS-Size']};line-height:${type['Body-XXS-Line']}}
.p-button-icon-only{width:48px;padding:0}.p-button-icon-only.p-button-lg{width:56px}.p-button-icon-only.p-button-sm{width:40px}
.p-button.p-button-outlined{box-shadow:inset 0 0 0 1.5px ${stroke('Stroke-Primary-Primary-700')}}
.p-button.p-button-outlined:not(:disabled):hover{box-shadow:inset 0 0 0 1.5px ${stroke('Stroke-Primary-Primary-600')}}
.p-button.p-button-outlined:not(:disabled):active{box-shadow:inset 0 0 0 1.5px ${stroke('Stroke-Primary-Primary-800')}}
.p-button:disabled:not(.p-button-outlined):not(.p-button-text){background:${s.primaryOverlay(300)};color:${s.c('Text-Neutral-Light')}}
.p-button.p-button-outlined:disabled{box-shadow:inset 0 0 0 1.5px ${s.primaryOverlay(300)};color:${s.primaryOverlay(300)}}
.p-button.p-button-text:disabled{color:${s.primaryOverlay(300)}}`,
      colorScheme: {
        root: {
          success: { background: s.sev.success.bg, hoverBackground: pal.success['800'], activeBackground: pal.success['900'], borderColor: s.sev.success.bg, hoverBorderColor: pal.success['800'], activeBorderColor: pal.success['900'], color: s.c('Text-Neutral-Light') },
          info: { background: s.sev.info.bg, hoverBackground: pal.info['700'], activeBackground: pal.info['800'], borderColor: s.sev.info.bg, hoverBorderColor: pal.info['700'], activeBorderColor: pal.info['800'], color: s.c('Text-Neutral-Light') },
          warn: { background: s.sev.warn.bg, hoverBackground: pal.warning['700'], activeBackground: pal.warning['800'], borderColor: s.sev.warn.bg, hoverBorderColor: pal.warning['700'], activeBorderColor: pal.warning['800'], color: s.c('Text-Neutral-Light') },
          danger: { background: s.sev.danger.bg, hoverBackground: pal.danger['700'], activeBackground: pal.danger['800'], borderColor: s.sev.danger.bg, hoverBorderColor: pal.danger['700'], activeBorderColor: pal.danger['800'], color: s.c('Text-Neutral-Light') },
        },
        outlined: {
          primary: { hoverBackground: s.primaryOverlay(50), activeBackground: s.primaryOverlay(100), borderColor: s.c('Stroke-Primary-Primary-700'), color: s.c('Text-Primary-Primary-700') },
        },
        text: {
          primary: { hoverBackground: s.primaryOverlay(50), activeBackground: s.primaryOverlay(100), color: s.c('Text-Primary-Primary-700') },
        },
      },
    },
    inputtext: {
      root: { paddingX: px('Spacing-S'), paddingY: px('Spacing-XXS'), borderRadius: px('Corner-XS'), sm: { fontSize: type['Body-XS-Size'], paddingX: px('Spacing-S'), paddingY: '6px' }, lg: { fontSize: type['Body-M-Size'], paddingX: px('Spacing-S'), paddingY: px('Spacing-XS') } },
      // Alturas do DS: lg 56 / md 48 / sm 40; raios 16 / 12 / 8; linha por tamanho
      css: () => `
.p-inputtext{height:48px;line-height:${type['Body-S-Line']};box-sizing:border-box}
.p-inputtext-lg{height:56px;border-radius:${px('Corner-S')};line-height:${type['Body-M-Line']}}
.p-inputtext-sm{height:40px;border-radius:${px('Corner-XXS')};line-height:${type['Body-XS-Line']}}`,
    },
    select: {
      root: { sm: { fontSize: type['Body-XS-Size'], paddingX: px('Spacing-XS'), paddingY: '6px' }, lg: { fontSize: type['Body-M-Size'], paddingX: px('Spacing-XS'), paddingY: px('Spacing-XS') } },
      css: () => `
.p-select{height:48px;box-sizing:border-box;align-items:center}
.p-select-label{line-height:${type['Body-S-Line']}}
.p-select-lg{height:56px;border-radius:${px('Corner-S')}}.p-select-lg .p-select-label{line-height:${type['Body-M-Line']}}
.p-select-sm{height:40px;border-radius:${px('Corner-XXS')}}.p-select-sm .p-select-label{line-height:${type['Body-XS-Line']}}`,
    },
    checkbox: {
      root: { borderRadius: px('Corner-XXS') },
      colorScheme: { root: { borderColor: s.c('Stroke-Neutral-Neutral-200'), hoverBorderColor: s.c('Stroke-Primary-Primary-700') } },
    },
    toggleswitch: {
      root: { width: '54px', height: '28px', borderRadius: px('Corner-S'), gap: px('Spacing-4XS'), borderWidth: '0' },
      handle: { size: '24px' },
      colorScheme: {
        root: { background: s.hoverOverlay, hoverBackground: s.hoverOverlay, checkedBackground: s.c('Background-Primary-Primary-700'), checkedHoverBackground: s.c('Background-Primary-Primary-700'), borderColor: 'transparent', hoverBorderColor: 'transparent', checkedBorderColor: 'transparent', checkedHoverBorderColor: 'transparent' },
        handle: { background: s.c('Background-Primary-Primary-700'), hoverBackground: s.c('Background-Primary-Primary-600'), checkedBackground: s.c('Background-Neutral-Neutral-50'), checkedHoverBackground: s.c('Background-Neutral-Overlay-Neutral-Overlay-700') },
      },
      css: () => `.p-toggleswitch-slider{box-shadow:0 0 0 1px ${s.c('Stroke-Neutral-Neutral-200')}}.p-toggleswitch-checked .p-toggleswitch-slider{box-shadow:none}`,
    },
    breadcrumb: {
      root: { padding: '0', background: 'transparent', gap: px('Spacing-XXXS'), transitionDuration: '0.2s' },
      item: { borderRadius: px('Corner-4XS'), gap: px('Spacing-XXXS') },
      colorScheme: {
        item: { color: s.c('Text-Neutral-Neutral-700'), hoverColor: s.textStrong, icon: { color: s.c('Icon-Neutral-Neutral-700'), hoverColor: s.c('Icon-Neutral-Neutral-900') } },
        separator: { color: s.c('Icon-Neutral-Neutral-500') },
      },
      css: () => `.p-breadcrumb{font-size:${type['Body-XXS-Size']};line-height:${type['Body-XXS-Line']}}.p-breadcrumb-item-link:hover{font-weight:${type['Weight-Semibold']}}`,
    },
    toast: {
      root: { width: '408px', borderRadius: px('Corner-S'), borderWidth: '0', blur: '0' },
      icon: { size: '24px' },
      content: { padding: '12px 16px', gap: px('Spacing-S') },
      text: { gap: px('Spacing-4XS') },
      summary: { fontWeight: type['Weight-Bold'], fontSize: type['Body-XS-Size'] },
      detail: { fontWeight: type['Weight-Regular'], fontSize: type['Body-XXS-Size'] },
      colorScheme: Object.fromEntries(
        (['info', 'success', 'warn', 'error'] as const).map((name) => [
          name,
          {
            background: s.surface,
            borderColor: 'transparent',
            color: s.textStrong,
            detailColor: s.text,
            shadow: `0 0 0 4px ${s.hoverOverlay}`,
            closeButton: { hoverBackground: s.hoverOverlay, focusRing: { color: s.c('Stroke-Primary-Primary-600'), shadow: 'none' } },
          },
        ]),
      ),
      css: () => `.p-toast-summary{line-height:${type['Body-XS-Line']}}.p-toast-detail{line-height:${type['Body-XXS-Line']};margin:0}`,
    },
    dialog: {
      root: { borderRadius: px('Corner-S') },
      header: { padding: px('Spacing-M'), gap: px('Spacing-M') },
      title: { fontSize: type['Title-L-Size'], fontWeight: type['Weight-Bold'] },
      content: { padding: `0 ${px('Spacing-M')} ${px('Spacing-M')}` },
      footer: { padding: `0 ${px('Spacing-M')} ${px('Spacing-M')}`, gap: px('Spacing-S') },
      css: () => `.p-dialog{border:none;box-shadow:inset 0 0 0 1px var(--p-content-border-color)}.p-dialog-title{line-height:${type['Title-L-Line']};color:var(--p-text-hover-color)}`,
    },
    confirmdialog: { icon: { size: '24px' }, content: { gap: px('Spacing-S') } },
    datatable: {
      colorScheme: {
        root: { borderColor: s.stroke },
        header: { background: 'transparent', borderColor: s.stroke, color: s.c('Text-Neutral-Neutral-800') },
        headerCell: { background: 'transparent', hoverBackground: s.hoverOverlay, selectedBackground: s.primaryOverlay(50), borderColor: s.stroke, color: s.c('Text-Neutral-Neutral-800'), hoverColor: s.textStrong, selectedColor: s.c('Text-Primary-Primary-700') },
        row: { background: 'transparent', hoverBackground: s.hoverOverlay, selectedBackground: s.primaryOverlay(50), color: s.c('Text-Neutral-Neutral-800'), hoverColor: s.textStrong, selectedColor: s.c('Text-Neutral-Neutral-800'), stripedBackground: s.hoverOverlay },
        bodyCell: { selectedBorderColor: s.stroke },
        footerCell: { background: 'transparent', borderColor: s.stroke, color: s.c('Text-Neutral-Neutral-800') },
        footer: { background: 'transparent', borderColor: s.stroke, color: s.c('Text-Neutral-Neutral-800') },
      },
      headerCell: { padding: '12px 4px', gap: px('Spacing-XXS') },
      bodyCell: { padding: '4px' },
      footerCell: { padding: '12px 4px' },
      columnTitle: { fontWeight: type['Weight-Semibold'] },
      css: () => `.p-datatable{font-size:${type['Body-XS-Size']};line-height:${type['Body-XS-Line']}}.p-datatable-tbody>tr>td{height:64px;box-sizing:border-box}`,
    },
    tabs: {
      tab: { padding: `0 ${px('Spacing-M')}`, gap: px('Spacing-XS'), fontWeight: type['Weight-Regular'], borderWidth: '0' },
      activeBar: { height: '2px', bottom: '0' },
      tablist: { borderWidth: '0' },
      colorScheme: {
        tab: { background: 'transparent', hoverBackground: s.primaryOverlay(50), activeBackground: 'transparent', borderColor: 'transparent', hoverBorderColor: 'transparent', activeBorderColor: 'transparent', color: s.c('Text-Neutral-Neutral-900'), hoverColor: s.c('Text-Neutral-Neutral-900'), activeColor: s.c('Text-Neutral-Neutral-900') },
        tabpanel: { background: 'transparent', color: s.text },
        activeBar: { background: s.c('Stroke-Primary-Primary-700') },
      },
      css: () => `.p-tab{height:48px;box-sizing:border-box;font-family:inherit;font-size:${type['Body-XS-Size']};line-height:${type['Body-XS-Line']}}.p-tab-active{font-weight:${type['Weight-Semibold']}}.p-tab:hover{border-radius:${px('Corner-XXS')} ${px('Corner-XXS')} 0 0}`,
    },
    tooltip: {
      root: { maxWidth: '240px', gutter: '4px', padding: `${px('Spacing-XXS')} ${px('Spacing-XS')}`, borderRadius: px('Corner-XXS') },
      colorScheme: { root: { background: s.c('Background-Neutral-Overlay-Neutral-Overlay-900'), color: s.textStrong } },
    },
    tag: {
      root: { fontSize: type['Body-XS-Size'], fontWeight: type['Weight-Regular'], padding: `${px('Spacing-XXXS')} ${px('Spacing-XXS')}`, gap: px('Spacing-XXXS'), borderRadius: px('Corner-XXS') },
      colorScheme: {
        success: { background: s.sev.success.tint, color: s.text },
        info: { background: s.sev.info.tint, color: s.text },
        warn: { background: s.sev.warn.tint, color: s.text },
        danger: { background: s.sev.danger.tint, color: s.text },
        secondary: { background: s.hoverOverlay, color: s.text },
      },
      css: () => `.p-tag{line-height:${type['Body-XS-Line']}}`,
    },
  };
  };

  const radius = {
    none: sizeOf('Corner-None'),
    xs: sizeOf('Corner-4XS'),
    sm: sizeOf('Corner-XXXS'),
    md: sizeOf('Corner-XXS'),
    lg: sizeOf('Corner-XS'),
    xl: sizeOf('Corner-S'),
  };

  const lc = component(light);
  const dc = component(dark);
  // `colorScheme` de cada componente vira { light, dark }; o resto é comum aos dois modos.
  const components: Record<string, unknown> = {};
  for (const [name, def] of Object.entries(lc)) {
    const { colorScheme: lightScheme, ...rest } = def as Record<string, unknown>;
    const darkScheme = (dc as Record<string, { colorScheme?: unknown }>)[name].colorScheme;
    components[name] = lightScheme ? { ...rest, colorScheme: { light: lightScheme, dark: darkScheme } } : rest;
  }

  return {
    primitive: {
      borderRadius: radius,
      blue: pal.info, sky: pal.info,
      green: pal.success, emerald: pal.success,
      orange: pal.warning, amber: pal.warning, yellow: pal.warning,
      red: pal.danger, rose: pal.danger,
      slate: pal.neutral, gray: pal.neutral, zinc: pal.neutral, neutral: pal.neutral, stone: pal.neutral,
      secondary: pal.secondary,
    },
    semantic: {
      transitionDuration: '0.2s',
      focusRing: { width: '2px', style: 'solid', color: light.c('Stroke-Primary-Primary-600'), offset: '2px', shadow: 'none' },
      disabledOpacity: '0.6',
      iconSize: '1.5rem',
      anchorGutter: '2px',
      primary: pal.primary,
      formField: {
        paddingX: '12px', paddingY: '10px', sm: { fontSize: type['Body-XS-Size'], paddingX: '12px', paddingY: '8px' }, lg: { fontSize: type['Body-M-Size'], paddingX: '16px', paddingY: '12px' },
        borderRadius: sizeOf('Corner-XS'),
        focusRing: { width: '0', style: 'none', color: 'transparent', offset: '0', shadow: 'none' },
      },
      list: { padding: sizeOf('Spacing-XXXS'), gap: sizeOf('Spacing-4XS'), header: { padding: '8px 12px 4px 12px' }, option: { padding: sizeOf('Spacing-XXS'), borderRadius: sizeOf('Corner-XXS') }, optionGroup: { padding: '8px 12px', fontWeight: type['Weight-Semibold'] } },
      content: { borderRadius: sizeOf('Corner-XS') },
      overlay: {
        select: { borderRadius: sizeOf('Corner-XS') },
        popover: { borderRadius: sizeOf('Corner-XS'), padding: sizeOf('Spacing-XXXS') },
        modal: { borderRadius: sizeOf('Corner-S'), padding: sizeOf('Spacing-M') },
      },
      navigation: { list: { padding: sizeOf('Spacing-XXXS'), gap: sizeOf('Spacing-4XS') }, item: { padding: sizeOf('Spacing-XXS'), borderRadius: sizeOf('Corner-XXS'), gap: sizeOf('Spacing-XXS') }, submenuLabel: { padding: '8px 12px', fontWeight: type['Weight-Semibold'] }, submenuIcon: { size: '14px' } },
      colorScheme: { light: { ...light.semantic, surface: { 0: light.c('Background-Neutral-Light'), ...pal.neutral } }, dark: { ...dark.semantic, surface: { 0: dark.c('Text-Neutral-Light'), ...darkSurface(pal.neutral, dark) } } },
    },
    components,
  };
}

/** No escuro, a escala `surface` parte dos fundos escuros do DS (Neutral 50/100/150 do modo escuro). */
function darkSurface(neutral: Scale, dark: { c: (key: string) => string }): Scale {
  return {
    ...neutral,
    // superfícies usadas pelo Aura no escuro (900/950 = fundos; 800/700 = elevações)
    '950': dark.c('BG0'),
    '900': dark.c('Background-Neutral-Neutral-50'),
    '800': dark.c('Background-Neutral-Neutral-100'),
    '700': dark.c('Background-Neutral-Neutral-150'),
  };
}

type PresetResult = ReturnType<typeof definePreset>;

/** Cria o preset PrimeVue 4 (Aura + tokens do DS). */
export function createDsPreset(options: DsPresetOptions = {}): PresetResult {
  const definition = dsPresetDefinition(options);
  return definePreset(Aura, { ...definition, css: dsCss(options.icons !== false) } as unknown as Parameters<typeof definePreset>[1]);
}
