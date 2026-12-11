import {
  cloneElement, forwardRef, isValidElement, useCallback, useEffect, useId, useState,
  type HTMLAttributes, type ReactElement, type ReactNode,
} from 'react';
import '../../../components/Tooltip/Tooltip.css';
import { cx } from '../../utils';

/** Posição do BALÃO em relação ao alvo (nomes do Figma: Bottom Left = `bottom-start`, Left Top = `left-start`…). */
export type TooltipPlacement =
  | 'top-start' | 'top-center' | 'top-end'
  | 'bottom-start' | 'bottom-center' | 'bottom-end'
  | 'left-start' | 'left-center' | 'left-end'
  | 'right-start' | 'right-center' | 'right-end';

export interface TooltipBubbleProps extends HTMLAttributes<HTMLDivElement> {
  /** Sem `placement` = variante Default do Figma (sem seta). */
  placement?: TooltipPlacement;
  children: ReactNode;
}

/** O balão em si (Figma 6034:1213), sem comportamento. Use `Tooltip` para ligar a um elemento. */
export const TooltipBubble = forwardRef<HTMLDivElement, TooltipBubbleProps>(function TooltipBubble(
  { placement, className, children, ...rest },
  ref,
) {
  return (
    <div ref={ref} role="tooltip" className={cx('tooltip', placement && `tooltip--${placement}`, className)} {...rest}>
      {placement && <span className="tooltip__arrow" aria-hidden="true" />}
      <div className="tooltip__content">{children}</div>
    </div>
  );
});

export interface TooltipProps {
  /** Texto (ou nó) do balão. */
  content: ReactNode;
  placement?: TooltipPlacement;
  /** Controle externo. Sem ele, abre com hover/foco e fecha com mouse-out/blur/Escape. */
  open?: boolean;
  /** Elemento alvo (um único elemento focável recebe `aria-describedby`). */
  children: ReactElement<Record<string, unknown>>;
  className?: string;
}

/** Tooltip com comportamento: hover e foco abrem, Escape fecha. */
export function Tooltip({ content, placement = 'top-center', open, children, className }: TooltipProps) {
  const id = useId();
  const [hover, setHover] = useState(false);
  const visible = open ?? hover;
  const show = useCallback(() => setHover(true), []);
  const hide = useCallback(() => setHover(false), []);
  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') hide(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [visible, hide]);
  const target = isValidElement(children) ? cloneElement(children, { 'aria-describedby': visible ? id : undefined }) : children;
  return (
    <span
      className={cx('tooltip-anchor', className)}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {target}
      {visible && <TooltipBubble id={id} placement={placement}>{content}</TooltipBubble>}
    </span>
  );
}
