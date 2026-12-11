import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import '../../../components/ScrollBars/ScrollBars.css';
import '../../../components/Search/Search.css';
import '../../../components/Textfield/Textfield.css';
import '../../../components/TimePicker/TimePicker.css';
import { cx } from '../../utils';
import { IconButton } from '../Button';
import { FieldLabel } from '../Field';

export interface TimePickerProps {
  /** Figma: Size. */
  size?: 'lg' | 'md' | 'sm' | 'xs';
  label?: ReactNode;
  required?: boolean;
  help?: boolean;
  /** "HH:MM" (24h). */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Passo dos minutos (padrão 5). */
  minuteStep?: number;
  error?: boolean;
  message?: ReactNode;
  disabled?: boolean;
  /** Figma: Variant = Opened. */
  defaultOpen?: boolean;
  placeholder?: string;
  id?: string;
  className?: string;
}

const pad = (n: number) => String(n).padStart(2, '0');
const VALID = /^([01]\d|2[0-3]):([0-5]\d)$/;

/** Time Picker (Figma 18753:2716): campo "HH:MM" com popover de horas e minutos. */
export function TimePicker({ size = 'lg', label, required, help, value, defaultValue = '', onChange, minuteStep = 5, error, message, disabled, defaultOpen = false, placeholder = 'HH:MM', id, className }: TimePickerProps) {
  const auto = useId();
  const tid = id ?? auto;
  const [inner, setInner] = useState(defaultValue);
  const text = value ?? inner;
  const [open, setOpen] = useState(defaultOpen);
  const root = useRef<HTMLDivElement>(null);
  const [h, m] = VALID.test(text) ? text.split(':') : ['', ''];
  const set = (t: string) => { setInner(t); onChange?.(t); };
  useEffect(() => {
    if (!open) return;
    const away = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', away);
    return () => document.removeEventListener('mousedown', away);
  }, [open]);
  const invalid = error || (text !== '' && !VALID.test(text) && text.length === 5);
  const hours = Array.from({ length: 24 }, (_, i) => pad(i));
  const minutes = Array.from({ length: Math.ceil(60 / minuteStep) }, (_, i) => pad(i * minuteStep));
  return (
    <div ref={root} className={cx('field', 'search', 'text-input', 'time-picker', `search--${size}`, `text-input--${size}`, open && 'time-picker--open', invalid && 'field--error', disabled && 'field--disabled', className)}
      onKeyDown={(e) => { if (e.key === 'Escape' && open) { e.stopPropagation(); setOpen(false); } }}>
      {label && <FieldLabel htmlFor={tid} required={required} help={help}>{label}</FieldLabel>}
      <div className="field__box">
        <input id={tid} className="field__control" inputMode="numeric" maxLength={5} placeholder={placeholder} disabled={disabled} required={required} value={text} aria-invalid={invalid || undefined}
          aria-describedby={message ? `${tid}-msg` : undefined}
          onChange={(e) => { let t = e.target.value.replace(/[^\d:]/g, ''); if (/^\d{3,4}$/.test(t)) t = `${t.slice(0, t.length - 2)}:${t.slice(-2)}`; set(t.length === 4 && t.includes(':') && t.indexOf(':') === 1 ? `0${t}` : t); }} />
        <IconButton className="time-picker__button" aria-label="Escolher horário" aria-haspopup="dialog" aria-expanded={open} disabled={disabled} onClick={() => setOpen(!open)} iconClassName="time-picker__icon" icon={'schedule'} />
      </div>
      {open && (
        <div className="time-picker__popover" role="dialog" aria-label="Escolher horário">
          <div className="time-picker__col scrollbar scrollbar--vertical" role="listbox" aria-label="Horas">
            {hours.map((x) => <button key={x} type="button" role="option" aria-selected={x === h} className="time-picker__opt" onClick={() => set(`${x}:${m || '00'}`)}>{x}</button>)}
          </div>
          <div className="time-picker__col scrollbar scrollbar--vertical" role="listbox" aria-label="Minutos">
            {minutes.map((x) => <button key={x} type="button" role="option" aria-selected={x === m} className="time-picker__opt" onClick={() => set(`${h || '00'}:${x}`)}>{x}</button>)}
          </div>
        </div>
      )}
      {message && <span id={`${tid}-msg`} className="field__message">{message}</span>}
    </div>
  );
}
