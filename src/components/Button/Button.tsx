import { Icon, type IconSlot } from '../../icons/Icon';
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import '../../../components/Button/Button.css';
import { cx } from '../../utils';

export type ButtonVariant = 'filled' | 'outline' | 'subtle' | 'light' | 'ia';
export type ButtonSize = 'lg' | 'md' | 'sm' | 'xs';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: Variant. Padrão `filled`. */
  variant?: ButtonVariant;
  /** Figma: Size (LG 56, MD 48, SM 40, XS 32). Padrão `md`. */
  size?: ButtonSize;
  /** Figma: Position Icon. Sem valor = Off. */
  iconPosition?: 'left' | 'right';
  /** Ícone à esquerda: nome do Material Symbols (snake_case do Figma, ex.: `'search'`) ou um componente <svg> próprio. */
  startIcon?: IconSlot;
  /** Ícone à direita. */
  endIcon?: IconSlot;
  /** Atalho: ícone usado com `iconPosition` (padrão 'add', o placeholder genérico do Figma). */
  icon?: IconSlot;
  /** Largura 100%. */
  fullWidth?: boolean;
}

/**
 * Button (Figma 5608:389). Os estados Hover/Click/Disable são reais:
 * `:hover`, `:active` e `disabled` nativos — não há prop de estado.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'filled', size = 'md', iconPosition, icon = 'add', startIcon, endIcon, fullWidth, className, type = 'button', children, ...rest },
  ref,
) {
  const slot = (name: IconSlot) => <Icon className="btn__icon" name={name} />;
  const start = startIcon ?? (iconPosition === 'left' ? icon : undefined);
  const end = endIcon ?? (iconPosition === 'right' ? icon : undefined);
  const label: ReactNode = variant === 'ia' ? <span className="btn__label">{children}</span> : children;
  return (
    <button
      ref={ref}
      type={type}
      className={cx('btn', `btn--${variant}`, `btn--${size}`, fullWidth && 'btn--full', className)}
      {...rest}
    >
      {start && slot(start)}
      {label}
      {end && slot(end)}
    </button>
  );
});
