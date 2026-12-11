import { forwardRef, type HTMLAttributes } from 'react';
import '../../../components/Badges/Badges.css';
import { cx } from '../../utils';

export type BadgeVariant = 'error' | 'warning' | 'info' | 'success' | 'disable';

export interface BadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Figma: Variant (Error, Warning, Info, Sucess, Disable). Padrão `error`. */
  variant?: BadgeVariant;
  /** Figma: Number = On → passe `count`. Sem `count` = Number Off (bolinha de 8 px). */
  count?: number;
  /** Acima deste valor mostra "{max}+". Padrão 99. */
  max?: number;
}

/** Badge (Figma 5920:3307 e variantes). Número 22 px ou bolinha 8 px. */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { variant = 'error', count, max = 99, className, ...rest },
  ref,
) {
  const dot = count === undefined;
  return (
    <span
      ref={ref}
      className={cx('badge', dot ? 'badge--dot' : 'badge--number', `badge--${variant}`, className)}
      {...(dot ? { role: 'status' } : {})}
      {...rest}
    >
      {dot ? null : count > max ? `${max}+` : count}
    </span>
  );
});
