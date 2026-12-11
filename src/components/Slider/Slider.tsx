import { useRef, useState, type HTMLAttributes, type KeyboardEvent, type PointerEvent } from 'react';
import '../../../components/Slider/Slider.css';
import { cx } from '../../utils';

export interface SliderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  onChange?: (value: number) => void;
  /** Texto lido pelo leitor de tela no lugar do número (ex.: "150%"). */
  'aria-valuetext'?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
}

const clampTo = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** Slider (Figma "Slider" 12694:9703, usado no Cropper): trilha 8px r100, preenchimento Primary 600 e thumb no fim do preenchimento (8px; 14px em hover/foco/arraste). */
export function Slider({ value, defaultValue, min = 0, max = 100, step = 1, disabled, onChange, className, 'aria-label': ariaLabel, 'aria-labelledby': labelledBy, 'aria-valuetext': valueText, ...rest }: SliderProps) {
  const [inner, setInner] = useState(defaultValue ?? min);
  const [dragging, setDragging] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const v = clampTo(value ?? inner, min, max);
  const pct = max > min ? ((v - min) / (max - min)) * 100 : 0;
  const decimals = (String(step).split('.')[1] ?? '').length;
  const commit = (n: number) => {
    const next = +clampTo(n, min, max).toFixed(decimals + 2);
    if (value === undefined) setInner(next);
    if (next !== v) onChange?.(next);
  };
  const fromPointer = (e: PointerEvent) => {
    const r = trackRef.current!.getBoundingClientRect();
    const ratio = clampTo((e.clientX - r.left) / r.width, 0, 1);
    commit(Math.round((min + ratio * (max - min)) / step) * step);
  };
  const onKey = (e: KeyboardEvent) => {
    if (disabled) return;
    const big = Math.max(step, (max - min) / 10);
    const map: Record<string, number> = { ArrowRight: v + step, ArrowUp: v + step, ArrowLeft: v - step, ArrowDown: v - step, PageUp: v + big, PageDown: v - big, Home: min, End: max };
    if (e.key in map) { e.preventDefault(); commit(map[e.key]); }
  };
  return (
    <div ref={trackRef} className={cx('slider', disabled && 'slider--disabled', dragging && 'slider--dragging', className)} data-disabled={disabled || undefined}
      onPointerDown={(e) => { if (disabled) return; e.currentTarget.setPointerCapture(e.pointerId); setDragging(true); fromPointer(e); (e.currentTarget.querySelector('.slider__thumb') as HTMLElement | null)?.focus({ preventScroll: true }); e.preventDefault(); }}
      onPointerMove={(e) => { if (dragging) fromPointer(e); }}
      onPointerUp={() => setDragging(false)} onPointerCancel={() => setDragging(false)} {...rest}>
      <div className="slider__fill" style={{ width: `${pct}%` }}>
        <span className="slider__thumb" role="slider" tabIndex={disabled ? -1 : 0} aria-orientation="horizontal" aria-valuemin={min} aria-valuemax={max} aria-valuenow={v}
          aria-valuetext={valueText} aria-label={ariaLabel} aria-labelledby={labelledBy} aria-disabled={disabled || undefined} onKeyDown={onKey} />
      </div>
    </div>
  );
}
