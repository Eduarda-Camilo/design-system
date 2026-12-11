import { useEffect, useId, useRef, type HTMLAttributes, type ReactNode } from 'react';
import '../../../components/Modal/Modal.css';
import { cx } from '../../utils';
import { Button, IconButton } from '../Button';

export interface ModalAction { label: ReactNode; onClick?: () => void }
export interface ModalProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: ReactNode;
  description?: ReactNode;
  /** Mostra o modal sobre um fundo escurecido (padrão false: só o painel, útil em docs/testes). */
  overlay?: boolean;
  onClose?: () => void;
  primaryAction?: ModalAction;
  secondaryAction?: ModalAction;
  /** Conteúdo (Figma: slot "Itens"). */
  children?: ReactNode;
}

/** Modal (Figma 21573:151). Com `overlay`, fecha com Escape e clique no fundo, e devolve o foco ao fechar. */
export function Modal({ title, description, overlay, onClose, primaryAction, secondaryAction, children, className, ...rest }: ModalProps) {
  const id = useId();
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!overlay) return;
    const prev = document.activeElement as HTMLElement | null;
    panel.current?.focus();
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { onClose?.(); return; }
      if (e.key !== 'Tab') return;
      // focus trap: Tab e Shift+Tab circulam dentro do diálogo
      const root = panel.current;
      if (!root) return;
      const items = [...root.querySelectorAll<HTMLElement>('a[href], button, input, select, textarea, [tabindex]')].filter((el) => el.tabIndex >= 0 && !(el as HTMLButtonElement).disabled && el.getClientRects().length > 0);
      if (!items.length) { e.preventDefault(); root.focus(); return; }
      const first = items[0], last = items[items.length - 1], a = document.activeElement;
      if (!root.contains(a) || a === root) { e.preventDefault(); (e.shiftKey ? last : first).focus(); }
      else if (e.shiftKey && a === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && a === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('keydown', esc); prev?.focus?.(); };
  }, [overlay, onClose]);
  const dialog = (
    <div ref={panel} role="dialog" aria-modal={overlay || undefined} aria-labelledby={`${id}-t`} aria-describedby={description ? `${id}-d` : undefined} tabIndex={-1}
      className={cx('modal', className)} {...rest}>
      <div className="modal__header">
        <div className="modal__heading">
          <h2 id={`${id}-t`} className="modal__title">{title}</h2>
          {description && <p id={`${id}-d`} className="modal__description">{description}</p>}
        </div>
        <IconButton className="modal__close" aria-label="Fechar" onClick={onClose} iconClassName="modal__close-icon" icon={'close'} />
      </div>
      {children !== undefined && <div className="modal__body">{children}</div>}
      {(primaryAction || secondaryAction) && (
        <div className="modal__actions">
          {secondaryAction && <Button variant="subtle" size="md" onClick={secondaryAction.onClick}>{secondaryAction.label}</Button>}
          {primaryAction && <Button variant="filled" size="md" onClick={primaryAction.onClick}>{primaryAction.label}</Button>}
        </div>
      )}
    </div>
  );
  return overlay ? <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose?.(); }}>{dialog}</div> : dialog;
}
