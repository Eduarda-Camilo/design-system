import { Icon } from '../../icons/Icon';
import { useId, useState, type HTMLAttributes, type ReactNode } from 'react';
import '../../../components/Collapse/Collapse.css';
import { cx } from '../../utils';

export interface CollapseProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: ReactNode;
  description?: ReactNode;
  /** 0–100: barra de progresso verde com percentual. */
  progress?: number;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Conteúdo exibido quando aberto (Figma: slot "media content"). */
  children?: ReactNode;
}

/** Collapse / Accordion (Figma 12694:9202). Estados Default e Opened. */
export function Collapse({ title, description, progress, open, defaultOpen = false, onOpenChange, children, className, ...rest }: CollapseProps) {
  const [inner, setInner] = useState(defaultOpen);
  const isOpen = open ?? inner;
  const id = useId();
  const toggle = () => { if (open === undefined) setInner(!isOpen); onOpenChange?.(!isOpen); };
  const pct = progress === undefined ? undefined : Math.min(100, Math.max(0, Math.round(progress)));
  return (
    <div className={cx('collapse', className)} {...rest}>
      <button type="button" className="collapse__header" aria-expanded={isOpen} aria-controls={`${id}-c`} onClick={toggle}>
        <span className="collapse__text">
          <span className="collapse__title">{title}</span>
          {description && <span className="collapse__description">{description}</span>}
        </span>
        <Icon className="collapse__icon" name={isOpen ? 'remove' : 'add'} />
      </button>
      {pct !== undefined && (
        <div className="collapse__progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Progresso">
          <div className="collapse__track"><div className="collapse__fill" style={{ width: `${pct}%` }} /></div>
          <span className="collapse__percent">{pct}%</span>
        </div>
      )}
      {isOpen && <div id={`${id}-c`} role="region" className="collapse__content">{children}</div>}
    </div>
  );
}
