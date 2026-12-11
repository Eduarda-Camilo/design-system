import type { CSSProperties, HTMLAttributes } from 'react';
import '../../../components/Widget/Widget.css';
import { cx } from '../../utils';

export type WidgetSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type WidgetViewport = '1920' | '1440' | 'mobile';
/** Medidas do Figma (Widget Desktop 6129:10715 / Mobile 6129:10773): [largura, altura]. */
export const WIDGET_SIZES: Record<WidgetViewport, Partial<Record<WidgetSize, [number, number]>>> = {
  '1920': { xs: [284, 75], sm: [130, 130], md: [284, 158], lg: [284, 284], xl: [284, 438] },
  '1440': { xs: [204, 75], sm: [90, 90], md: [204, 158], lg: [204, 284], xl: [204, 438] },
  mobile: { xs: [336, 75], sm: [336, 75], md: [162, 162], lg: [336, 187], xl: [336, 336] },
};

export interface WidgetProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Size (Extra Small … Extra Large). No mobile, "Small" tem 336×75 (use `xs`). */
  size?: WidgetSize;
  /** Figma: Property (1920×1080, 1440×1024) ou mobile. */
  viewport?: WidgetViewport;
  /** Figma: guias Tight (8) / Loose (16). */
  padding?: 'tight' | 'loose';
}

/** Widget (Figma 6129:10715 / 6129:10773): cartão de painel com tamanhos fixos; o conteúdo vai em `children`. */
export function Widget({ size = 'md', viewport = '1920', padding = 'loose', className, style, children, ...rest }: WidgetProps) {
  const dim = WIDGET_SIZES[viewport][size] ?? WIDGET_SIZES[viewport].md!;
  const s: CSSProperties = { width: dim[0], height: dim[1], ...style };
  return <div className={cx('widget', `widget--${padding}`, className)} style={s} {...rest}>{children}</div>;
}
