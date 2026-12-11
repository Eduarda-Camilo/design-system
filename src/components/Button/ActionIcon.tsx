import { Icon, type IconSlot } from '../../icons/Icon';
import { forwardRef, type ButtonHTMLAttributes } from 'react';
import '../../../components/Button/Button.css';
import { cx } from '../../utils';
import type { ButtonVariant, ButtonSize } from './Button';

export interface ActionIconProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label'> {
  /** Nome acessível (obrigatório: o botão não tem texto). */
  'aria-label': string;
  /** Figma: Variant (Filled, Outline, Subtle, Light, IA). */
  variant?: ButtonVariant;
  /** LG 56, MD 48, SM 40, XS 32. */
  size?: ButtonSize;
  /** Ícone: nome do Material Symbols (snake_case do Figma, ex.: `'settings'`) ou um componente <svg> próprio. Padrão: `'add'`. */
  icon?: IconSlot;
}

/** Action Icon (Figma 5608:827): botão só com ícone. Estados reais via CSS. */
export const ActionIcon = forwardRef<HTMLButtonElement, ActionIconProps>(function ActionIcon(
  { variant = 'filled', size = 'md', icon = 'add', className, type = 'button', ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx('btn-icon', `btn-icon--${variant}`, `btn-icon--${size}`, className)}
      {...rest}
    >
      <Icon className="btn-icon__glyph" name={icon} />
    </button>
  );
});
