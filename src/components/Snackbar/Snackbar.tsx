import { Icon, type IconSlot } from '../../icons/Icon';
import { useEffect, type HTMLAttributes, type ReactNode } from 'react';
import '../../../components/Snackbar/Snackbar.css';
import { cx } from '../../utils';
import { IconButton } from '../Button';

export type SnackbarState = 'danger' | 'success' | 'warning' | 'info';
const ICONS: Record<SnackbarState, IconSlot> = { danger: 'cancel', success: 'check_circle', warning: 'warning', info: 'info' };

export interface SnackbarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma: State. */
  state?: SnackbarState;
  /** Figma: Size = Desktop | Mobile. */
  size?: 'desktop' | 'mobile';
  title: ReactNode;
  description?: ReactNode;
  actionLabel?: ReactNode;
  onAction?: () => void;
  onClose?: () => void;
  closeLabel?: string;
  /** Fecha sozinho (chama onClose) após N ms. Sem valor, fica até o usuário fechar. */
  autoHideMs?: number;
  icon?: IconSlot;
}

/** Snackbar / Toast (Figma 6029:1429). Danger e Warning usam role=alert; os demais, status. */
export function Snackbar({ state = 'info', size = 'desktop', title, description, actionLabel = 'Text Button', onAction, onClose, closeLabel = 'Fechar', autoHideMs, icon, className, ...rest }: SnackbarProps) {
  useEffect(() => {
    if (!autoHideMs || !onClose) return;
    const t = setTimeout(onClose, autoHideMs);
    return () => clearTimeout(t);
  }, [autoHideMs, onClose]);
  const badge = <span className="snackbar__badge"><Icon className="snackbar__badge-icon" name={icon ?? ICONS[state]} /></span>;
  const text = <div className="snackbar__text"><p className="snackbar__title">{title}</p>{description && <p className="snackbar__description">{description}</p>}</div>;
  const action = actionLabel ? <button type="button" className="snackbar__action" onClick={onAction}>{actionLabel}</button> : null;
  const close = <IconButton className="snackbar__close" aria-label={closeLabel} onClick={onClose} iconClassName="snackbar__close-icon" icon={'close'} />;
  return (
    <div role={state === 'danger' || state === 'warning' ? 'alert' : 'status'} className={cx('snackbar', `snackbar--${state}`, size === 'mobile' && 'snackbar--mobile', className)} {...rest}>
      {size === 'mobile' ? (
        <>
          <div className="snackbar__main">{badge}<div className="snackbar__body">{text}{action}</div></div>
          {close}
        </>
      ) : (
        <>
          <div className="snackbar__main">{badge}{text}</div>
          <div className="snackbar__end">{action}{close}</div>
        </>
      )}
    </div>
  );
}
