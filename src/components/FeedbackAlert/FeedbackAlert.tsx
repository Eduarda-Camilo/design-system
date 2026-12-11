import { Icon, type IconSlot } from '../../icons/Icon';
import type { HTMLAttributes, ReactNode } from 'react';
import '../../../components/FeedbackAlert/FeedbackAlert.css';
import { cx } from '../../utils';

export type FeedbackAlertType = 'error' | 'warning' | 'success' | 'info' | 'neutral';
const ICONS: Record<FeedbackAlertType, IconSlot> = { error: 'error', warning: 'warning', success: 'check_circle', info: 'info', neutral: 'info' };

export interface FeedbackAlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  type?: FeedbackAlertType;
  title: ReactNode;
  description?: ReactNode;
  icon?: IconSlot;
}

/** Feedback Alert (Figma 24190:165). Erros e avisos usam role=alert; os demais, status. */
export function FeedbackAlert({ type = 'info', title, description, icon, className, ...rest }: FeedbackAlertProps) {
  return (
    <div role={type === 'error' || type === 'warning' ? 'alert' : 'status'} className={cx('feedback-alert', `feedback-alert--${type}`, className)} {...rest}>
      <Icon className="feedback-alert__icon" name={icon ?? ICONS[type]} />
      <div className="feedback-alert__text">
        <p className="feedback-alert__title">{title}</p>
        {description && <p className="feedback-alert__description">{description}</p>}
      </div>
    </div>
  );
}
