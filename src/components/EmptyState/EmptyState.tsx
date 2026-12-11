import { Icon, type IconSlot } from '../../icons/Icon';
import type { HTMLAttributes, ReactNode } from 'react';
import '../../../components/EmptyState/EmptyState.css';
import { cx } from '../../utils';
import { Button } from '../Button';

export interface EmptyStateAction { label: ReactNode; onClick?: () => void }
export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: ReactNode;
  description?: ReactNode;
  icon?: IconSlot;
  primaryAction?: EmptyStateAction;
  secondaryAction?: EmptyStateAction;
}

/** Empty State (Figma 7965:5381). */
export function EmptyState({ title, description, icon = 'add', primaryAction, secondaryAction, className, ...rest }: EmptyStateProps) {
  return (
    <div className={cx('empty-state', className)} {...rest}>
      <div className="empty-state__content">
        <span className="empty-state__icon" aria-hidden="true"><Icon className="empty-state__glyph" name={icon} /></span>
        <div className="empty-state__text">
          <h3 className="empty-state__title">{title}</h3>
          {description && <p className="empty-state__description">{description}</p>}
        </div>
      </div>
      {(primaryAction || secondaryAction) && (
        <div className="empty-state__actions">
          {secondaryAction && <Button variant="subtle" size="sm" onClick={secondaryAction.onClick}>{secondaryAction.label}</Button>}
          {primaryAction && <Button variant="filled" size="sm" onClick={primaryAction.onClick}>{primaryAction.label}</Button>}
        </div>
      )}
    </div>
  );
}
