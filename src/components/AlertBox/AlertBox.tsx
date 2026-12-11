import { Icon, type IconSlot } from '../../icons/Icon';
import type { HTMLAttributes, ReactNode } from 'react';
import { useId } from 'react';
import '../../../components/AlertBox/AlertBox.css';
import { cx } from '../../utils';
import { Button } from '../Button';

export type AlertBoxState = 'info' | 'success' | 'danger' | 'warning';
const ICONS: Record<AlertBoxState, IconSlot> = { info: 'info', success: 'check_circle', danger: 'cancel', warning: 'info' };

export interface AlertBoxAction { label: ReactNode; onClick?: () => void }

export interface AlertBoxProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma: State. */
  state?: AlertBoxState;
  /** Figma: Device. */
  device?: 'desktop' | 'mobile';
  title: ReactNode;
  description?: ReactNode;
  /** Ação secundária (Subtle) e principal (Filled). */
  secondaryAction?: AlertBoxAction;
  primaryAction?: AlertBoxAction;
  /** Substitui o ícone do estado. */
  icon?: IconSlot;
}

/** Alert Box (Figma 1349:4736). Desktop: Subtle + Filled lado a lado (SM). Mobile: Filled em cima, Subtle embaixo (MD). */
export function AlertBox({ state = 'info', device = 'desktop', title, description, primaryAction, secondaryAction, icon, className, ...rest }: AlertBoxProps) {
  const id = useId();
  const size = device === 'desktop' ? 'sm' : 'md';
  const primary = primaryAction && <Button key="p" variant="filled" size={size} fullWidth onClick={primaryAction.onClick}>{primaryAction.label}</Button>;
  const secondary = secondaryAction && <Button key="s" variant="subtle" size={size} fullWidth onClick={secondaryAction.onClick}>{secondaryAction.label}</Button>;
  return (
    <div role="alertdialog" aria-labelledby={`${id}-t`} aria-describedby={description ? `${id}-d` : undefined}
      className={cx('alert-box', `alert-box--${device}`, `alert-box--${state}`, className)} {...rest}>
      <div className="alert-box__content">
        <span className="alert-box__icon" aria-hidden="true"><Icon className="alert-box__glyph" name={icon ?? ICONS[state]} /></span>
        <div className="alert-box__text">
          <p id={`${id}-t`} className="alert-box__title">{title}</p>
          {description && <p id={`${id}-d`} className="alert-box__description">{description}</p>}
        </div>
      </div>
      {(primary || secondary) && (
        <div className="alert-box__actions">{device === 'desktop' ? [secondary, primary] : [primary, secondary]}</div>
      )}
    </div>
  );
}
