import { Icon } from '../../icons/Icon';
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import '../../../components/ScrollBars/ScrollBars.css';
import '../../../components/Field/Field.css';
import '../../../components/Select/Select.css';
import { cx } from '../../utils';
import { FieldLabel } from '../Field';

export interface SelectOption { value: string; label: string; disabled?: boolean }
export interface SelectProps {
  /** Figma: Size. */
  size?: 'lg' | 'md' | 'sm' | 'xs';
  label?: ReactNode;
  required?: boolean;
  help?: boolean;
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  error?: boolean;
  message?: ReactNode;
  disabled?: boolean;
  /** Abre ao montar (útil em documentação e testes). */
  defaultOpen?: boolean;
  id?: string;
  className?: string;
}

/** Select (Figma 1124:1007): combobox com lista (setas, Home/End, Enter/Espaço, Escape, digitação). */
export function Select({ size = 'lg', label, required, help, options, value, defaultValue, onChange, placeholder = 'Input Label', error, message, disabled, defaultOpen = false, id, className }: SelectProps) {
  const auto = useId();
  const sid = id ?? auto;
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const [open, setOpen] = useState(defaultOpen);
  const [active, setActive] = useState(Math.max(options.findIndex((o) => o.value === current), 0));
  const root = useRef<HTMLDivElement>(null);
  const selected = options.find((o) => o.value === current);
  useEffect(() => {
    if (!open) return;
    const away = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', away);
    return () => document.removeEventListener('mousedown', away);
  }, [open]);
  const pick = (i: number) => { const o = options[i]; if (!o || o.disabled) return; setInner(o.value); onChange?.(o.value); setOpen(false); };
  const move = (d: number) => {
    let i = active;
    for (let n = 0; n < options.length; n++) { i = (i + d + options.length) % options.length; if (!options[i].disabled) break; }
    setActive(i);
  };
  const onKey = (e: KeyboardEvent) => {
    if (disabled) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!open) setOpen(true); else move(e.key === 'ArrowDown' ? 1 : -1); }
    else if (e.key === 'Home' && open) { e.preventDefault(); const f = options.findIndex((o) => !o.disabled); if (f >= 0) setActive(f); }
    else if (e.key === 'End' && open) { e.preventDefault(); const l = options.map((o) => !o.disabled).lastIndexOf(true); if (l >= 0) setActive(l); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (open) pick(active); else setOpen(true); }
    else if (e.key === 'Escape' && open) { e.preventDefault(); setOpen(false); }
    else if (e.key.length === 1 && /\S/.test(e.key)) {
      const i = options.findIndex((o, k) => k > active && o.label.toLowerCase().startsWith(e.key.toLowerCase()));
      const j = i >= 0 ? i : options.findIndex((o) => o.label.toLowerCase().startsWith(e.key.toLowerCase()));
      if (j >= 0) { setActive(j); if (!open) setOpen(true); }
    }
  };
  return (
    <div ref={root} className={cx('field', 'select', `select--${size}`, open && 'select--open', error && 'field--error', disabled && 'field--disabled', className)}>
      {label && <FieldLabel htmlFor={sid} required={required} help={help}>{label}</FieldLabel>}
      <button id={sid} type="button" role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={`${sid}-list`} aria-invalid={error || undefined} aria-required={required || undefined}
        aria-describedby={message ? `${sid}-msg` : undefined} aria-activedescendant={open ? `${sid}-o${active}` : undefined} disabled={disabled} className="select__box"
        onClick={() => setOpen(!open)} onKeyDown={onKey}>
        <span className="select__value">{selected ? selected.label : placeholder}</span>
        <Icon className="select__arrow" name={'keyboard_arrow_down'} />
      </button>
      {open && (
        <ul id={`${sid}-list`} role="listbox" className="select__list scrollbar scrollbar--vertical">
          {options.map((o, i) => (
            <li key={o.value} id={`${sid}-o${i}`} role="option" aria-selected={o.value === current} aria-disabled={o.disabled || undefined} data-active={i === active} className="select__option"
              onMouseEnter={() => setActive(i)} onMouseDown={(e) => e.preventDefault()} onClick={() => pick(i)}>{o.label}</li>
          ))}
        </ul>
      )}
      {message && <span id={`${sid}-msg`} className="field__message">{message}</span>}
    </div>
  );
}
