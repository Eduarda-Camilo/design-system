import { forwardRef, type HTMLAttributes } from 'react';
import '../../../components/ScrollBars/ScrollBars.css';
import { cx } from '../../utils';

export interface ScrollAreaProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Scroll Bars Vertical / Horizontal. Sem valor = ambos. */
  orientation?: 'vertical' | 'horizontal';
}

/** Área rolável com a barra do Figma (6104:5258): 4px, track Overlay 50, thumb Overlay 350. */
export const ScrollArea = forwardRef<HTMLDivElement, ScrollAreaProps>(function ScrollArea(
  { orientation, className, tabIndex = 0, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      tabIndex={tabIndex}
      className={cx('scrollbar', orientation && `scrollbar--${orientation}`, className)}
      {...rest}
    />
  );
});
