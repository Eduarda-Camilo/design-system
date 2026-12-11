import type { CSSProperties, HTMLAttributes } from 'react';
import '../../../components/CircularProgress/CircularProgress.css';
import { cx } from '../../utils';

export interface CircularProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** 0–100. */
  value: number;
  /** Diâmetro em px. Figma: 48, 56 (padrão) e 66. */
  size?: number;
  /** Mostra o "NN%" no centro (Figma: sim). */
  showValue?: boolean;
}

/**
 * Anel de 4.257px (stroke INSIDE) em todos os tamanhos, igual na trilha e no progresso. O progresso usa strokeCap ROUND
 * (lido no nó 8806:208): as pontas arredondadas ficam DENTRO do trecho de 0 a v% (a ponta termina onde o arco acaba).
 */
const STROKE = 4.257;

/** Progresso circular (Figma 8806:208). */
export function CircularProgress({ value, size = 56, showValue = true, className, style, ...rest }: CircularProgressProps) {
  const v = Math.min(100, Math.max(0, Math.round(value)));
  const r = (size - STROKE) / 2;
  const c = 2 * Math.PI * r;
  const arc = v >= 100 ? c : Math.max(0.01, (c * v) / 100 - STROKE);
  return (
    <div
      role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={v}
      className={cx('circular-progress', size <= 48 && 'circular-progress--xs', className)}
      style={{ '--cp-size': `${size}px`, ...style } as CSSProperties}
      {...rest}
    >
      <svg className="circular-progress__svg" viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle className="circular-progress__track" cx={size / 2} cy={size / 2} r={r} strokeWidth={STROKE} />
        {v > 0 && (
          <circle
            className="circular-progress__fill" cx={size / 2} cy={size / 2} r={r} strokeWidth={STROKE}
            strokeDasharray={`${arc} ${c}`} strokeDashoffset={v >= 100 ? 0 : -STROKE / 2}
          />
        )}
      </svg>
      {showValue && <span className="circular-progress__label">{v}%</span>}
    </div>
  );
}
