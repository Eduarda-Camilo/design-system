import { forwardRef, type HTMLAttributes, type InputHTMLAttributes, type ReactNode } from 'react';
import '../../../components/Checkbox/Checkbox.css';
import { cx } from '../../utils';

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: ReactNode;
  boxSide?: 'left' | 'right';
  rowClassName?: string;
}

/** Radio button (Figma 1477:377, "Radio buttons"). Use o mesmo `name` para agrupar. */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { label, boxSide = 'left', rowClassName, className, disabled, ...rest },
  ref,
) {
  const noText = label === undefined || label === null || label === '';
  return (
    <label className={cx('radio', boxSide === 'right' && 'radio--right', noText && 'radio--no-text', disabled && 'radio--disabled', rowClassName)}>
      <input ref={ref} type="radio" className={cx('radio__input', className)} disabled={disabled} {...rest} />
      <span className="radio__circle" />
      {!noText && <span className="radio__label">{label}</span>}
    </label>
  );
});

export interface GroupProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: 'vertical' | 'horizontal';
}

/** Agrupa Checkboxes (role=group). */
export function CheckboxGroup({ orientation = 'vertical', className, ...rest }: GroupProps) {
  return <div role="group" className={cx('checkbox-group', orientation === 'horizontal' && 'checkbox-group--horizontal', className)} {...rest} />;
}

/** Agrupa Radios (role=radiogroup). */
export function RadioGroup({ orientation = 'vertical', className, ...rest }: GroupProps) {
  return <div role="radiogroup" className={cx('radio-group', orientation === 'horizontal' && 'radio-group--horizontal', className)} {...rest} />;
}
