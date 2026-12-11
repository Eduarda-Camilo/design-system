import { Icon, type IconSlot } from '../../icons/Icon';
import { forwardRef, type HTMLAttributes } from 'react';
import '../../../components/Tags/Tags.css';
import { cx } from '../../utils';

export type TagVariant = 'success' | 'info' | 'warning' | 'danger' | 'neutral' | 'outline';

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma: Variant. Padrão `neutral`. */
  variant?: TagVariant;
  /** `overlay-100` (padrão, semântico por tema) ou `overlay-200` (2ª linha do Figma, primitivo). */
  fill?: 'overlay-100' | 'overlay-200';
  /** Ícone (Material Symbols ou componente <svg>). Padrão: 'add'. */
  icon?: IconSlot;
  iconLeft?: boolean;
  iconRight?: boolean;
}

/** Tag (Figma 6029:1994). */
export const Tag = forwardRef<HTMLSpanElement, TagProps>(function Tag(
  { variant = 'neutral', fill = 'overlay-100', icon = 'add', iconLeft, iconRight, className, children, ...rest },
  ref,
) {
  return (
    <span
      ref={ref}
      className={cx('tag', `tag--${variant}`, fill === 'overlay-200' && 'tag--overlay-200', className)}
      {...rest}
    >
      {iconLeft && <Icon className="tag__icon" name={icon} />}
      <span className="tag__label">{children}</span>
      {iconRight && <Icon className="tag__icon" name={icon} />}
    </span>
  );
});
