import { forwardRef, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import '../../../components/Search/Search.css';
import '../../../components/DatePicker/DatePicker.css';
import { cx } from '../../utils';
import { IconButton } from '../Button';
import { FieldLabel } from '../Field';
import { Calendar } from '../Calendar';

export interface DatePickerProps {
  /** Figma: Size. */
  size?: 'lg' | 'md' | 'sm' | 'xs';
  label?: ReactNode;
  required?: boolean;
  help?: boolean;
  value?: Date | null;
  defaultValue?: Date | null;
  onChange?: (date: Date | null) => void;
  placeholder?: string;
  disabled?: boolean;
  error?: boolean;
  message?: ReactNode;
  /** Abre o calendário na primeira renderização (útil em demos/testes). */
  defaultOpen?: boolean;
  id?: string;
  className?: string;
}

const fmt = (d: Date | null | undefined) => d ? `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}` : '';
const mask = (raw: string) => { const n = raw.replace(/\D/g, '').slice(0, 8); return n.length > 4 ? `${n.slice(0, 2)}/${n.slice(2, 4)}/${n.slice(4)}` : n.length > 2 ? `${n.slice(0, 2)}/${n.slice(2)}` : n; };
const parse = (s: string) => {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s); if (!m) return null;
  const d = new Date(+m[3], +m[2] - 1, +m[1]);
  return d.getFullYear() === +m[3] && d.getMonth() === +m[2] - 1 && d.getDate() === +m[1] ? d : null;
};

/** Date Picker (Figma 18852:1211): campo dd/mm/aaaa com máscara + Calendar em popover. */
export const DatePicker = forwardRef<HTMLInputElement, DatePickerProps>(function DatePicker(
  { size = 'md', label, required, help, value, defaultValue = null, onChange, placeholder = 'dd/mm/aaaa', disabled, error, message, defaultOpen = false, id, className }, ref,
) {
  const auto = useId();
  const inputId = id ?? auto;
  const [inner, setInner] = useState<Date | null>(defaultValue);
  const date = value !== undefined ? value : inner;
  const [text, setText] = useState(fmt(date));
  const [open, setOpen] = useState(defaultOpen);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => { setText(fmt(date)); }, [date]);
  useEffect(() => {
    if (!open) return;
    const away = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', away); document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', away); document.removeEventListener('keydown', esc); };
  }, [open]);
  const commit = (d: Date | null) => { if (value === undefined) setInner(d); onChange?.(d); };
  return (
    <div ref={root} className={cx('field', 'search', `search--${size}`, 'datepicker', `datepicker--${size}`, open && 'datepicker--open', error && 'field--error', disabled && 'field--disabled', className)} style={{ width: 264 }}>
      {label && <FieldLabel htmlFor={inputId} required={required} help={help}>{label}</FieldLabel>}
      <div className="field__box">
        <input ref={ref} id={inputId} className="field__control" inputMode="numeric" autoComplete="off" disabled={disabled} required={required}
          placeholder={placeholder} value={text} aria-invalid={error || undefined}
          onClick={() => !disabled && setOpen(true)}
          onChange={(e) => { const t = mask(e.target.value); setText(t); const d = parse(t); if (d) commit(d); else if (t === '') commit(null); }} />
        <IconButton className="datepicker__button" aria-label="Abrir calendário" aria-expanded={open} disabled={disabled} onClick={() => setOpen(!open)} iconClassName="datepicker__icon" icon={'calendar_month'} />
      </div>
      {message && <span className="field__message">{message}</span>}
      {open && !disabled && (
        <div className="datepicker__popover" role="dialog" aria-label="Calendário">
          <Calendar value={date} defaultMonth={date ?? undefined} onChange={(d) => { commit(d); setOpen(false); }} />
        </div>
      )}
    </div>
  );
});
