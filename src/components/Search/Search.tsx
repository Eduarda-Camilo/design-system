import { Icon, type IconSlot } from '../../icons/Icon';
import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react';
import '../../../components/Search/Search.css';
import { cx } from '../../utils';
import { FieldLabel } from '../Field';

export interface SearchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Figma: Size. */
  size?: 'lg' | 'md' | 'sm' | 'xs';
  label?: ReactNode;
  required?: boolean;
  help?: boolean;
  /** Ícone do slot (padrão: 'search'). */
  icon?: IconSlot;
  error?: boolean;
  message?: ReactNode;
  rowClassName?: string;
}

/** Search (Figma 6110:532). `<input type="search">`; Focus/Typing são estados reais do navegador. */
export const Search = forwardRef<HTMLInputElement, SearchProps>(function Search(
  { size = 'lg', label, required, help, icon = 'search', error, message, disabled, rowClassName, className, id, placeholder = ' ', ...rest },
  ref,
) {
  const auto = useId();
  const inputId = id ?? auto;
  const msgId = `${inputId}-msg`;
  return (
    <div className={cx('field', 'search', `search--${size}`, error && 'field--error', disabled && 'field--disabled', rowClassName)}>
      {label && <FieldLabel htmlFor={inputId} required={required} help={help}>{label}</FieldLabel>}
      <div className="field__box">
        <input ref={ref} id={inputId} type="search" className={cx('field__control', className)} disabled={disabled} required={required}
          placeholder={placeholder} aria-invalid={error || undefined} aria-describedby={message ? msgId : undefined} {...rest} />
        <Icon className="search__icon" name={icon} />
      </div>
      {message && <span id={msgId} className="field__message">{message}</span>}
    </div>
  );
});
