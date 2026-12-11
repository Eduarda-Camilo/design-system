import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import '../../../components/ProgressBar/ProgressBar.css';
import { cx } from '../../utils';

export interface ProgressBarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Progresso de 0 a 100. */
  value: number;
  /** Texto do título (Figma: "Title Exemple"). Também vira o nome acessível. */
  title?: ReactNode;
  /** Figma: Variante 1 = percentual na linha do título (`stacked`, padrão). Variante 2 = barra e percentual lado a lado (`inline`). */
  layout?: 'stacked' | 'inline';
  /** Mostra o percentual (padrão: sim). */
  showPercentage?: boolean;
  /** Nome acessível quando não há `title`. */
  'aria-label'?: string;
}

const clamp = (v: number) => Math.min(100, Math.max(0, Number.isFinite(v) ? v : 0));

/** Progress Bar (Figma 18641:699). `role="progressbar"` com aria-valuenow. */
export const ProgressBar = forwardRef<HTMLDivElement, ProgressBarProps>(function ProgressBar(
  { value, title, layout = 'stacked', showPercentage = true, className, 'aria-label': ariaLabel, ...rest },
  ref,
) {
  const v = clamp(value);
  const pct = showPercentage ? <span className="progress__percentage">{Math.round(v)}%</span> : null;
  const bar = (
    <div className="progress__bar">
      <div className="progress__fill" style={{ width: `${v}%` }} />
    </div>
  );
  return (
    <div
      ref={ref}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(v)}
      aria-label={typeof title === 'string' ? title : ariaLabel}
      className={cx('progress', className)}
      {...rest}
    >
      {(title !== undefined || layout === 'stacked') && (
        <div className="progress__header">
          {title !== undefined && <p className="progress__title">{title}</p>}
          {layout === 'stacked' && pct}
        </div>
      )}
      {layout === 'stacked' ? bar : (
        <div className="progress__row">
          {bar}
          {pct}
        </div>
      )}
    </div>
  );
});
