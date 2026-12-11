import { Icon } from '../../icons/Icon';
import { useId, useState, type HTMLAttributes } from 'react';
import '../../../components/NumberButton/NumberButton.css';
import { cx } from '../../utils';

export interface NumberButtonProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Figma: Tamanho. */
  size?: 'lg' | 'md' | 'sm' | 'xs';
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: number) => void;
  disabled?: boolean;
  /** Rótulos acessíveis dos botões. */
  decrementLabel?: string;
  incrementLabel?: string;
}

/** Number Button (Figma 14662:31020): − valor +. Controlado (`value`/`onChange`) ou não. */
export function NumberButton({
  size = 'lg', value, defaultValue = 0, min = -Infinity, max = Infinity, step = 1, onChange, disabled,
  decrementLabel = 'Diminuir', incrementLabel = 'Aumentar', className, ...rest
}: NumberButtonProps) {
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const valueId = useId();
  const set = (n: number) => {
    const next = Math.min(max, Math.max(min, n));
    if (value === undefined) setInner(next);
    onChange?.(next);
  };
  return (
    <div role="group" className={cx('number-button', `number-button--${size}`, disabled && 'number-button--disabled', className)} {...rest}>
      <button type="button" className="number-button__step" aria-label={decrementLabel} aria-controls={valueId}
        disabled={disabled || current <= min} onClick={() => set(current - step)}>
        <Icon className="number-button__icon" name={'remove'} />
      </button>
      <output id={valueId} className="number-button__value" aria-live="polite">{current}</output>
      <button type="button" className="number-button__step" aria-label={incrementLabel} aria-controls={valueId}
        disabled={disabled || current >= max} onClick={() => set(current + step)}>
        <Icon className="number-button__icon" name={'add'} />
      </button>
    </div>
  );
}
