import type { CSSProperties, ElementType, HTMLAttributes } from 'react';
import '@material-symbols/font-300/rounded.css';
import '../../components/Icon/Icon.css';
import { cx } from '../utils';
import { iconMaskStyle } from './iconMask';

/**
 * Slot de ícone do DS: o **nome** do Material Symbols (snake_case, igual ao nome do nó no Figma, ex.: `settings`,
 * `arrow_back_ios`) ou, para um ícone próprio, um componente que renderize <svg>.
 */
export type IconSlot = string | ElementType;

export interface IconProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Nome do ícone (ligadura da fonte Material Symbols Rounded) ou componente <svg>. */
  name: IconSlot;
  /** Lado em px (largura e altura). Sem `size`, vale o tamanho da classe do slot. O opsz acompanha (20–48). */
  size?: number;
}

/** Material Symbols Rounded, weight 300, Fill 0, Grade 0, opsz automático. A fonte é carregada do pacote local. */
export function Icon({ name, size, className, style, ...rest }: IconProps) {
  const box: CSSProperties | undefined = size ? { width: size, height: size, ...style } : style;
  if (typeof name === 'string') {
    return (
      <span aria-hidden="true" data-icon={name} className={cx('ms-icon', className)} style={box} {...rest}>
        <span className="ms-glyph">{name}</span>
      </span>
    );
  }
  return <span aria-hidden="true" className={className} style={{ ...iconMaskStyle(name), ...box }} {...rest} />;
}
