import { forwardRef, type InputHTMLAttributes } from 'react';
import '../../../components/Toggle/Toggle.css';
import { cx } from '../../utils';

export interface ToggleProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size' | 'role'> {
  /** Figma: Size. LG 54×28 (padrão) ou XS 38×20. */
  size?: 'lg' | 'xs';
  /** Classe do <label> externo. */
  rowClassName?: string;
}

/**
 * Toggle / Switch (Figma 6034:960). `<input type="checkbox" role="switch">` nativo: use `checked`/`onChange`
 * (controlado) ou `defaultChecked`; sem texto visível, passe `aria-label`.
 */
export const Toggle = forwardRef<HTMLInputElement, ToggleProps>(function Toggle(
  { size = 'lg', className, rowClassName, disabled, ...rest },
  ref,
) {
  return (
    <label className={cx('toggle', `toggle--${size}`, disabled && 'toggle--disabled', rowClassName)}>
      <input ref={ref} type="checkbox" role="switch" className={cx('toggle__input', className)} disabled={disabled} {...rest} />
      <span className="toggle__track">
        <span className="toggle__thumb" />
      </span>
    </label>
  );
});
