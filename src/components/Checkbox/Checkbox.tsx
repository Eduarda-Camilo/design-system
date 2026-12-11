import { type IconSlot } from '../../icons/Icon';
import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { iconMaskStyle } from '../../icons/iconMask';
import '../../../components/Checkbox/Checkbox.css';
import { cx } from '../../utils';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Texto do rótulo. Sem rótulo = "No text" do Figma: passe `aria-label`. */
  label?: ReactNode;
  /** Figma: Box Side. Padrão `left`. */
  boxSide?: 'left' | 'right';
  /** Ícone de marcado (Material Symbols ou componente <svg>). Padrão: 'check' ("check" do Figma). */
  checkIcon?: IconSlot;
  /** Classe da linha (<label>). */
  rowClassName?: string;
}

/** Checkbox (Figma 1477:377). `<input type="checkbox">` nativo: teclado, foco, disabled e form funcionam. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, boxSide = 'left', checkIcon = 'check', rowClassName, className, disabled, ...rest },
  ref,
) {
  const noText = label === undefined || label === null || label === '';
  return (
    <label
      className={cx('checkbox', boxSide === 'right' && 'checkbox--right', noText && 'checkbox--no-text', disabled && 'checkbox--disabled', rowClassName)}
    >
      <input ref={ref} type="checkbox" className={cx('checkbox__input', className)} disabled={disabled} {...rest} />
      <span className="checkbox__box" data-icon={typeof checkIcon === 'string' ? checkIcon : undefined} style={typeof checkIcon === 'string' ? undefined : iconMaskStyle(checkIcon, '--checkbox-icon')} />
      {!noText && <span className="checkbox__label">{label}</span>}
    </label>
  );
});
