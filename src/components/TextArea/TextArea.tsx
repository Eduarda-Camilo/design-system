import { forwardRef, useId, useState, type ChangeEvent, type ReactNode, type TextareaHTMLAttributes } from 'react';
import '../../../components/TextArea/TextArea.css';
import { cx } from '../../utils';
import { FieldLabel } from '../Field';

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: ReactNode;
  required?: boolean;
  help?: boolean;
  error?: boolean;
  /** Mensagem de erro (estado Error) — substitui o contador. */
  message?: ReactNode;
  /** Mostra "Você pode usar até N caracteres." abaixo (usa `maxLength`). */
  showCounter?: boolean;
  rowClassName?: string;
}

/** Text Area (Figma 6110:467). Estados Default/Active/Typing vêm do foco e do conteúdo; Error e Disable por props. */
export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { label, required, help, error, message, showCounter, disabled, rowClassName, className, id, maxLength, placeholder = ' ', onChange, ...rest },
  ref,
) {
  const auto = useId();
  const inputId = id ?? auto;
  const msgId = `${inputId}-msg`;
  const [len, setLen] = useState(String(rest.value ?? rest.defaultValue ?? '').length);
  const handle = (e: ChangeEvent<HTMLTextAreaElement>) => { setLen(e.target.value.length); onChange?.(e); };
  const counter = showCounter && maxLength !== undefined && !error && !disabled
    ? `Você pode usar até ${maxLength - len} caracteres.` : null;
  const note = error && message ? message : counter;
  return (
    <div className={cx('field', 'textarea', error && 'field--error', disabled && 'field--disabled', rowClassName)}>
      {label && <FieldLabel htmlFor={inputId} required={required} help={help && !error}>{label}</FieldLabel>}
      <div className="field__box">
        <textarea ref={ref} id={inputId} className={cx('field__control', className)} disabled={disabled} required={required}
          maxLength={maxLength} placeholder={placeholder} aria-invalid={error || undefined} aria-describedby={note ? msgId : undefined}
          onChange={handle} {...rest} />
      </div>
      {note && <span id={msgId} className="field__message" aria-live="polite">{note}</span>}
    </div>
  );
});
