import type { HTMLAttributes } from 'react';
import '../../../components/SliderDots/SliderDots.css';
import { cx } from '../../utils';

export interface SliderDotsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Figma: 3, 4 ou 5 dots (aceita qualquer número ≥ 1). */
  count?: number;
  /** Índice ativo (0-based). */
  index?: number;
  onChange?: (index: number) => void;
  label?: (i: number, count: number) => string;
}

/** Slider Dots (Figma 24811:18473): indicador de página de carrossel. */
export function SliderDots({ count = 3, index = 0, onChange, label = (i, n) => `Ir para o slide ${i + 1} de ${n}`, className, ...rest }: SliderDotsProps) {
  return (
    <div role="group" aria-label="Slides" className={cx('slider-dots', className)} {...rest}>
      {Array.from({ length: count }, (_, i) => (
        <button key={i} type="button" className={cx('slider-dots__dot', i === index && 'slider-dots__dot--active')} aria-label={label(i, count)} aria-current={i === index || undefined} onClick={() => onChange?.(i)} />
      ))}
    </div>
  );
}
