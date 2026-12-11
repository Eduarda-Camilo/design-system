import { Icon, type IconSlot } from '../../icons/Icon';
import { useRef, useState, type HTMLAttributes, type KeyboardEvent } from 'react';
import '../../../components/Segmented/Segmented.css';
import { cx } from '../../utils';

export interface SegmentedOption { value: string; label: string; icon?: IconSlot }
export interface SegmentedProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  options: SegmentedOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Mostra o ícone (Figma: add 18). Cada opção pode trazer o seu. */
  showIcon?: boolean;
}

/** Segmented (Figma 6027:843): grupo de botões exclusivos (radiogroup, setas navegam). */
export function Segmented({ options, value, defaultValue, onChange, showIcon = true, className, ...rest }: SegmentedProps) {
  const [inner, setInner] = useState(defaultValue ?? options[0]?.value);
  const current = value ?? inner;
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const select = (v: string) => { setInner(v); onChange?.(v); };
  const onKey = (e: KeyboardEvent, i: number) => {
    const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + options.length) % options.length;
    refs.current[n]?.focus(); select(options[n].value);
  };
  return (
    <div role="radiogroup" className={cx('segmented', className)} {...rest}>
      {options.map((o, i) => {
        const pos = options.length === 1 ? 'single' : i === 0 ? 'left' : i === options.length - 1 ? 'right' : 'center';
        const on = o.value === current;
        return (
          <div key={o.value} className={cx('segmented__cell', `segmented__cell--${pos}`)}>
            <button ref={(el) => { refs.current[i] = el; }} type="button" role="radio" aria-checked={on} tabIndex={on ? 0 : -1} className="segmented__button"
              onClick={() => select(o.value)} onKeyDown={(e) => onKey(e, i)}>
              {showIcon && <Icon className="segmented__icon" name={o.icon ?? 'add'} />}{o.label}
            </button>
          </div>
        );
      })}
    </div>
  );
}
