import type { CSSProperties, HTMLAttributes } from 'react';
import '../../../components/Skeleton/Skeleton.css';
import { cx } from '../../utils';

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  width?: number | string;
  height?: number | string;
  /** Raio (padrão 12). */
  radius?: number | string;
  /** Desliga a animação (Figma: State = Start). */
  static?: boolean;
}

/** Skeleton (Figma 6027:1049): placeholder de carregamento com varredura; respeita prefers-reduced-motion. */
export function Skeleton({ width, height, radius, static: still, className, style, ...rest }: SkeletonProps) {
  const s: CSSProperties = { ...(width !== undefined && { width }), ...(height !== undefined && { height }), ...(radius !== undefined && { borderRadius: radius }), ...style };
  return <div aria-hidden="true" className={cx('skeleton', still && 'skeleton--static', className)} style={s} {...rest} />;
}
