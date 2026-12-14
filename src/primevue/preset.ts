import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';
import generated from './tokens.generated.json';

const tokens = generated;

type Flat = Record<string, string>;
export type DsVariant = 'default' | 'habilita';
export type DsMode = 'light' | 'dark';

export interface DsPresetOptions {
  /** `default` = tema padrão (primária laranja). `habilita` = tema Habilita (primária azul, secundária laranja). */
  variant?: DsVariant;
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
    return {
      t, c, sev, surface, surfaceRaised, stroke, text, textStrong, hoverOverlay, primaryOverlay, disabledText,
      semantic: {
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
  const component = (s: typeof light) => ({
    button: {
      root: {
        borderRadius: sizeOf('Corner-XS'),
        paddingX: sizeOf('Spacing-M'),
        paddingY: sizeOf('Spacing-XS'),
        gap: sizeOf('Spacing-XXS'),
        iconOnlyWidth: '48px',
        label: { fontWeight: type['Weight-Semibold'] },
        sm: { fontSize: type['Body-XS-Size'], paddingX: sizeOf('Spacing-S'), paddingY: sizeOf('Spacing-XXS') },
        lg: { fontSize: type['Body-M-Size'], paddingX: sizeOf('Spacing-L'), paddingY: sizeOf('Spacing-S') },
      },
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
      root: { paddingX: '12px', paddingY: '10px', borderRadius: sizeOf('Corner-XS'), sm: { fontSize: type['Body-XS-Size'], paddingX: '12px', paddingY: '8px' }, lg: { fontSize: type['Body-M-Size'], paddingX: '16px', paddingY: '12px' } },
    },
    breadcrumb: {
      root: { padding: '0', background: 'transparent', gap: sizeOf('Spacing-XXXS'), transitionDuration: '0.2s' },
      item: { borderRadius: sizeOf('Corner-4XS'), gap: sizeOf('Spacing-XXXS') },
      colorScheme: {
        item: { color: s.c('Text-Neutral-Neutral-700'), hoverColor: s.textStrong, icon: { color: s.c('Icon-Neutral-Neutral-700'), hoverColor: s.c('Icon-Neutral-Neutral-900') } },
        separator: { color: s.c('Icon-Neutral-Neutral-500') },
      },
    },
    toast: {
      root: { width: '408px', borderRadius: sizeOf('Corner-S'), borderWidth: '0', blur: '0' },
      icon: { size: '24px' },
      content: { padding: '12px 16px', gap: sizeOf('Spacing-S') },
      text: { gap: sizeOf('Spacing-4XS') },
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
    },
    dialog: {
      root: { borderRadius: sizeOf('Corner-S') },
      header: { padding: sizeOf('Spacing-M'), gap: sizeOf('Spacing-M') },
      title: { fontSize: type['Title-L-Size'], fontWeight: type['Weight-Bold'] },
      content: { padding: `0 ${sizeOf('Spacing-M')} ${sizeOf('Spacing-M')}` },
      footer: { padding: `0 ${sizeOf('Spacing-M')} ${sizeOf('Spacing-M')}`, gap: sizeOf('Spacing-S') },
    },
    confirmdialog: { icon: { size: '24px' }, content: { gap: sizeOf('Spacing-S') } },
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
      headerCell: { padding: '12px 4px', gap: sizeOf('Spacing-XXS') },
      bodyCell: { padding: '8px 4px' },
      footerCell: { padding: '12px 4px' },
      columnTitle: { fontWeight: type['Weight-Semibold'] },
    },
    tabs: {
      colorScheme: {
        tab: { background: 'transparent', hoverBackground: s.primaryOverlay(50), activeBackground: 'transparent', borderColor: s.stroke, hoverBorderColor: s.stroke, activeBorderColor: s.c('Stroke-Primary-Primary-700'), color: s.c('Text-Neutral-Neutral-700'), hoverColor: s.text, activeColor: s.text },
        tabpanel: { background: 'transparent', color: s.text },
        activeBar: { background: s.c('Stroke-Primary-Primary-700') },
      },
    },
    tooltip: {
      root: { maxWidth: '240px', gutter: '4px', padding: `${sizeOf('Spacing-XXS')} ${sizeOf('Spacing-XS')}`, borderRadius: sizeOf('Corner-XXS') },
      colorScheme: { root: { background: s.c('Background-Neutral-Overlay-Neutral-Overlay-900'), color: s.textStrong } },
    },
    tag: { root: { fontSize: type['Body-XXS-Size'], fontWeight: type['Weight-Semibold'], padding: `${sizeOf('Spacing-4XS')} ${sizeOf('Spacing-XXS')}`, gap: sizeOf('Spacing-XXXS') } },
  });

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

/** CSS global que o Aura não cobre (fonte e tipografia de base). */
export function dsGlobalCss(): string {
  const type = tokens.typography as Flat;
  return `:root{--p-font-family:'${type['Family-Plain']}',sans-serif}.p-component{font-family:var(--p-font-family);font-size:${type['Body-S-Size']};line-height:${type['Body-S-Line']}}`;
}

type PresetResult = ReturnType<typeof definePreset>;

/** Cria o preset PrimeVue 4 (Aura + tokens do DS). */
export function createDsPreset(options: DsPresetOptions = {}): PresetResult {
  const definition = dsPresetDefinition(options);
  return definePreset(Aura, { ...definition, css: () => dsGlobalCss() } as unknown as Parameters<typeof definePreset>[1]);
}
