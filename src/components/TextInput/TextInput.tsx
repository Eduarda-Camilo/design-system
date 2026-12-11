import { forwardRef, useId, type ElementType, type InputHTMLAttributes, type ReactNode } from 'react';
import '../../../components/Search/Search.css';
import '../../../components/Textfield/Textfield.css';
import { cx } from '../../utils';
import { iconMaskStyle } from '../../icons/iconMask';
import { FieldLabel } from '../Field';

export interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Figma: Size. */
  size?: 'lg' | 'md' | 'sm' | 'xs';
  label?: ReactNode;
  required?: boolean;
  help?: boolean;
  /** Ícone opcional no fim do campo. */
  icon?: ElementType;
  error?: boolean;
  /** Figma: State = Sucess. */
  success?: boolean;
  message?: ReactNode;
  rowClassName?: string;
}

/** Text Input (Figma 1124:707). Focus/Typing são estados reais do navegador. */
export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(function TextInput(
  { size = 'lg', label, required, help, icon, error, success, message, disabled, rowClassName, className, id, placeholder = ' ', type = 'text', ...rest },
  ref,
) {
  const auto = useId();
  const inputId = id ?? auto;
  const msgId = `${inputId}-msg`;
  return (
    <div className={cx('field', 'search', 'text-input', `search--${size}`, `text-input--${size}`, error && 'field--error', success && !error && 'text-input--success', disabled && 'field--disabled', rowClassName)}>
      {label && <FieldLabel htmlFor={inputId} required={required} help={help}>{label}</FieldLabel>}
      <div className="field__box">
        <input ref={ref} id={inputId} type={type} className={cx('field__control', className)} disabled={disabled} required={required}
          placeholder={placeholder} aria-invalid={error || undefined} aria-describedby={message ? msgId : undefined} {...rest} />
        {icon && <span className="text-input__icon" aria-hidden="true" style={iconMaskStyle(icon)} />}
      </div>
      {message && <span id={msgId} className="field__message">{message}</span>}
    </div>
  );
});
