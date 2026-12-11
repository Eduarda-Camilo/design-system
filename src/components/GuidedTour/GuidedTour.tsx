import { Icon } from '../../icons/Icon';
import type { HTMLAttributes, ReactNode } from 'react';
import '../../../components/GuidedTour/GuidedTour.css';
import { cx } from '../../utils';
import { Button } from '../Button';

export interface GuidedTourActionsProps extends HTMLAttributes<HTMLDivElement> {
  /** Passo atual (0-based) e total. */
  step: number;
  total: number;
  onPrev?: () => void;
  onNext?: () => void;
  prevLabel?: ReactNode;
  nextLabel?: ReactNode;
  finishLabel?: ReactNode;
}

/** _Action_Button (Figma 6676:1115): Anterior (subtle) · pontos · Próximo/Concluir (filled), XS. */
export function GuidedTourActions({ step, total, onPrev, onNext, prevLabel = 'Anterior', nextLabel = 'Próximo', finishLabel = 'Concluir', className, ...rest }: GuidedTourActionsProps) {
  const last = step >= total - 1;
  return (
    <div className={cx('tour-actions', className)} {...rest}>
      <div className="tour-actions__side">
        {step > 0 && <Button variant="subtle" size="xs" startIcon={'keyboard_arrow_left'} onClick={onPrev}>{prevLabel}</Button>}
      </div>
      <div className="tour-dots" role="img" aria-label={`Passo ${step + 1} de ${total}`}>
        {Array.from({ length: total }, (_, i) => <span key={i} className={cx('tour-dot', i === step && 'tour-dot--active')} />)}
      </div>
      <div className="tour-actions__side tour-actions__side--end">
        {last
          ? <Button variant="filled" size="xs" onClick={onNext}>{finishLabel}</Button>
          : <Button variant="filled" size="xs" endIcon={'keyboard_arrow_right'} onClick={onNext}>{nextLabel}</Button>}
      </div>
    </div>
  );
}

export interface GuidedTourTooltipProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma: Variant = Top|Bottom × Left|Center|Right. `placement` é onde o balão fica em relação ao alvo. */
  placement?: 'bottom' | 'top';
  align?: 'left' | 'center' | 'right';
  /** Figma: Property = Step-by-step | Tooltip progressivo (com ícone de info, sem ações). */
  kind?: 'step' | 'progressive';
  title: ReactNode;
  children?: ReactNode;
  step?: number;
  total?: number;
  onPrev?: () => void;
  onNext?: () => void;
}

/** Tooltip flutuante do Guided Tour (Figma 6676:983). */
export function GuidedTourTooltip({ placement = 'bottom', align = 'center', kind = 'step', title, children, step = 0, total = 3, onPrev, onNext, className, ...rest }: GuidedTourTooltipProps) {
  return (
    <div role="dialog" aria-label={typeof title === 'string' ? title : undefined} className={cx('tour-tooltip', `tour-tooltip--${align}`, placement === 'top' && 'tour-tooltip--top', className)} {...rest}>
      <span className="tour-tooltip__arrow" aria-hidden="true" />
      <div className="tour-tooltip__content">
        {kind === 'progressive' && <span className="tour-info"><Icon className="tour-info__icon" name={'info'} /></span>}
        <h3 className="tour-title">{title}</h3>
        <div className="tour-body">{children}</div>
        {kind === 'step' && <GuidedTourActions step={step} total={total} onPrev={onPrev} onNext={onNext} />}
      </div>
    </div>
  );
}

export interface GuidedTourModalProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: ReactNode;
  children?: ReactNode;
  image?: string;
  imageAlt?: string;
  step?: number;
  total?: number;
  onPrev?: () => void;
  onNext?: () => void;
}

/** Tour – Modal Central (Figma 6669:8900). */
export function GuidedTourModal({ title, children, image, imageAlt = '', step = 0, total = 3, onPrev, onNext, className, ...rest }: GuidedTourModalProps) {
  return (
    <div role="dialog" aria-label={typeof title === 'string' ? title : undefined} className={cx('tour-modal', className)} {...rest}>
      <div className="tour-modal__main">
        {image !== undefined && <img className="tour-modal__image" src={image} alt={imageAlt} />}
        <div className="tour-modal__text">
          <h3 className="tour-title">{title}</h3>
          <div className="tour-body">{children}</div>
        </div>
      </div>
      <GuidedTourActions step={step} total={total} onPrev={onPrev} onNext={onNext} />
    </div>
  );
}
