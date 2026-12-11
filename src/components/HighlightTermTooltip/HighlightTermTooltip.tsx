import { forwardRef, type HTMLAttributes } from 'react';
import '../../../components/HighlightTermTooltip/HighlightTermTooltip.css';
import { cx } from '../../utils';
import { ScrollArea } from '../ScrollArea';

export type HighlightTermTooltipProps = HTMLAttributes<HTMLDivElement>;

/** Highlight Term Tooltip (Figma 24802:7828): balão de definição com rolagem e seta inferior. */
export const HighlightTermTooltip = forwardRef<HTMLDivElement, HighlightTermTooltipProps>(function HighlightTermTooltip({ className, children, ...rest }, ref) {
  return (
    <div ref={ref} role="tooltip" className={cx('term-tooltip', className)} {...rest}>
      <div className="term-tooltip__content">
        <ScrollArea orientation="vertical" className="term-tooltip__scroll">{children}</ScrollArea>
      </div>
      <span className="term-tooltip__arrow" aria-hidden="true" />
    </div>
  );
});
