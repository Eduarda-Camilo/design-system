import { forwardRef, useId, useState, type InputHTMLAttributes, type ReactNode } from 'react';
import '../../../components/Search/Search.css';
import '../../../components/PasswordInput/PasswordInput.css';
import { cx } from '../../utils';
import { FieldLabel } from '../Field';
import { IconButton } from '../Button';

export interface PasswordInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  /** Figma: Size. */
  size?: 'lg' | 'md' | 'sm' | 'xs';
  label?: ReactNode;
  required?: boolean;
  help?: boolean;
  error?: boolean;
  message?: ReactNode;
  /** Figma: Visibility = on/off (controlado). */
  visible?: boolean;
  defaultVisible?: boolean;
  onVisibleChange?: (visible: boolean) => void;
  showLabel?: string;
  hideLabel?: string;
  rowClassName?: string;
}

/** Password Input (Figma 6107:840): campo de senha com botão de visibilidade. Focus/Typing são estados reais. */
export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(function PasswordInput(
  { size = 'lg', label, required, help, error, message, disabled, visible, defaultVisible = false, onVisibleChange, showLabel = 'Mostrar senha', hideLabel = 'Ocultar senha', rowClassName, className, id, placeholder = ' ', ...rest },
  ref,
) {
  const auto = useId();
  const inputId = id ?? auto;
  const msgId = `${inputId}-msg`;
  const [inner, setInner] = useState(defaultVisible);
  const shown = visible ?? inner;
  return (
    <div className={cx('field', 'search', 'password', `search--${size}`, `password--${size}`, error && 'field--error', disabled && 'field--disabled', rowClassName)}>
      {label && <FieldLabel htmlFor={inputId} required={required} help={help}>{label}</FieldLabel>}
      <div className="field__box">
        <input ref={ref} id={inputId} type={shown ? 'text' : 'password'} className={cx('field__control', className)} disabled={disabled} required={required}
          placeholder={placeholder} autoComplete="current-password" aria-invalid={error || undefined} aria-describedby={message ? msgId : undefined} {...rest} />
        <IconButton className="password__toggle" disabled={disabled} aria-label={shown ? hideLabel : showLabel} aria-pressed={shown} icon={shown ? 'visibility_off' : 'visibility'} iconClassName="search__icon"
          onClick={() => { setInner(!shown); onVisibleChange?.(!shown); }} />
      </div>
      {message && <span id={msgId} className="field__message">{message}</span>}
    </div>
  );
});
