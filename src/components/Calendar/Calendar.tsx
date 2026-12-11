import { useEffect, useRef, useState, type HTMLAttributes, type KeyboardEvent } from 'react';
import '../../../components/Calendar/Calendar.css';
import { cx } from '../../utils';
import { ActionIcon, Button } from '../Button';

const MONTHS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
const MONTH_NAMES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const WEEKDAYS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

export type CalendarView = 'month' | 'months' | 'years';
export type CalendarMarker = 'secondary' | 'primary' | 'success';

/** Período selecionado (Figma: Month with period 18819:1960). `end` é null enquanto só o início foi escolhido. */
export interface DateRange { start: Date | null; end: Date | null }

export type CalendarProps = CalendarSingleProps | CalendarRangeProps;

interface CalendarBaseProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Mês exibido na primeira renderização (padrão: mês de `value` ou hoje). */
  defaultMonth?: Date;
  /** Visão inicial (Figma: Month, Months, Years). */
  defaultView?: CalendarView;
  /** Marcadores (bolinhas 4px) por dia. */
  getMarkers?: (date: Date) => CalendarMarker[] | undefined;
  isDateDisabled?: (date: Date) => boolean;
}

export interface CalendarSingleProps extends CalendarBaseProps {
  mode?: 'single';
  /** Dia selecionado. */
  value?: Date | null;
  onChange?: (date: Date) => void;
}

export interface CalendarRangeProps extends CalendarBaseProps {
  /** Seleção de período: 1º clique escolhe o início, o 2º o fim. */
  mode: 'range';
  /** Controlado: `{ start, end }`. Sem `value` o componente guarda o período internamente. */
  value?: DateRange;
  onChange?: (range: DateRange) => void;
}

const key = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const same = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

/** Calendar (Figma Calendar_responsive 12694:2578): visões Month, Months e Years. */
export function Calendar(props: CalendarProps) {
  const { mode, value: valueProp, defaultMonth, defaultView = 'month', onChange, getMarkers, isDateDisabled, className, ...rest } = props as CalendarBaseProps & { mode?: 'single' | 'range'; value?: Date | DateRange | null; onChange?: (v: never) => void };
  const isRange = mode === 'range';
  const [innerRange, setInnerRange] = useState<DateRange>({ start: null, end: null });
  const [hover, setHover] = useState<Date | null>(null);
  const range: DateRange = isRange ? ((valueProp as DateRange | undefined) ?? innerRange) : { start: null, end: null };
  const [innerValue, setInnerValue] = useState<Date | null>(null);
  const value = isRange ? null : ((valueProp as Date | null | undefined) ?? innerValue);
  const today = new Date();
  const pick = (d: Date) => {
    if (!isRange) { if (valueProp === undefined) setInnerValue(d); (onChange as ((d: Date) => void) | undefined)?.(d); return; }
    const { start, end } = range;
    const next: DateRange = !start || end || d < start ? { start: d, end: null } : { start, end: d };
    if (!valueProp) setInnerRange(next);
    (onChange as ((r: DateRange) => void) | undefined)?.(next);
  };
  const lo = range.start; const hi = range.end ?? (range.start && hover && hover >= range.start ? hover : range.start);
  const inBand = (d: Date) => !!lo && !!hi && d >= lo && d <= hi && d.getMonth() === cursorMonthRef.current;
  const cursorMonthRef = { current: 0 };
  const [view, setView] = useState<CalendarView>(defaultView);
  const [cursor, setCursor] = useState(() => { const d = defaultMonth ?? value ?? (isRange ? range.start : null) ?? new Date(); return new Date(d.getFullYear(), d.getMonth(), 1); });
  const [yearBase, setYearBase] = useState(() => cursor.getFullYear());
  cursorMonthRef.current = cursor.getMonth();
  const year = cursor.getFullYear();
  const gridRef = useRef<HTMLDivElement>(null);
  const pendingFocus = useRef<string | null>(null);
  useEffect(() => {
    if (!pendingFocus.current) return;
    gridRef.current?.querySelector<HTMLElement>(`[data-date="${pendingFocus.current}"]`)?.focus();
    pendingFocus.current = null;
  }, [cursor, view]);
  /** Teclado na grade de dias: setas ±1 dia / ±7 dias, Home/End início/fim da semana, PageUp/PageDown mês anterior/próximo. */
  const onGridKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const iso = (e.target as HTMLElement).closest<HTMLElement>('[data-date]')?.dataset.date;
    if (!iso) return;
    const [y, m, dd] = iso.split('-').map(Number);
    const cur = new Date(y, m - 1, dd);
    const delta: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7, Home: -cur.getDay(), End: 6 - cur.getDay() };
    let target: Date | null = null;
    if (e.key in delta) target = new Date(y, m - 1, dd + delta[e.key]);
    else if (e.key === 'PageUp' || e.key === 'PageDown') { const mv = e.key === 'PageUp' ? -1 : 1; target = new Date(y, m - 1 + mv, Math.min(dd, new Date(y, m + mv, 0).getDate())); }
    if (!target) return;
    e.preventDefault();
    pendingFocus.current = key(target);
    if (target.getMonth() !== cursor.getMonth() || target.getFullYear() !== cursor.getFullYear()) setCursor(new Date(target.getFullYear(), target.getMonth(), 1));
    else { pendingFocus.current = null; gridRef.current?.querySelector<HTMLElement>(`[data-date="${key(target)}"]`)?.focus(); }
  };
  const title = `${MONTH_NAMES[cursor.getMonth()]} de ${year}`;

  const arrow = (dir: -1 | 1, label: string, onClick: () => void) => (
    <ActionIcon variant="subtle" size="xs" aria-label={label} icon={dir < 0 ? 'keyboard_arrow_left' : 'keyboard_arrow_right'} onClick={onClick} />
  );

  if (view === 'month') {
    const first = new Date(year, cursor.getMonth(), 1);
    const start = new Date(year, cursor.getMonth(), 1 - first.getDay());
    const weeks = Math.ceil((first.getDay() + new Date(year, cursor.getMonth() + 1, 0).getDate()) / 7);
    const rows = Array.from({ length: weeks }, (_, w) => Array.from({ length: 7 }, (_, d) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + w * 7 + d)));
    return (
      <div className={cx('calendar', 'calendar--month', isRange && 'calendar--period', className)} {...rest}>
        <div className="calendar__nav">
          {arrow(-1, 'Mês anterior', () => setCursor(new Date(year, cursor.getMonth() - 1, 1)))}
          <Button variant="subtle" size="xs" aria-label={`${title}, escolher mês`} onClick={() => setView('months')}>{title}</Button>
          {arrow(1, 'Próximo mês', () => setCursor(new Date(year, cursor.getMonth() + 1, 1)))}
        </div>
        <div ref={gridRef} className="calendar__grid" onMouseLeave={() => setHover(null)} onKeyDown={onGridKey}>
          <div className="calendar__row" aria-hidden="true">
            {WEEKDAYS.map((w, i) => <span key={i} className="calendar__weekday">{w}</span>)}
          </div>
          {rows.map((row, ri) => (
            <div className="calendar__row" key={ri}>
              {row.map((d, ci) => {
                const outside = d.getMonth() !== cursor.getMonth();
                const markers = outside ? undefined : getMarkers?.(d);
                const isStart = !!range.start && same(range.start, d);
                const isEnd = !!range.end && same(range.end, d);
                const selected = isRange ? isStart || isEnd : !!value && same(value, d);
                const band = isRange && inBand(d);
                const prev = ci > 0 && inBand(row[ci - 1]); const nextB = ci < 6 && inBand(row[ci + 1]);
                const disabled = outside || !!isDateDisabled?.(d);
                return (
                  <button key={d.toISOString()} type="button" className={cx('calendar__day', outside && 'calendar__day--outside', !!markers?.length && 'calendar__day--marked',
                    band && 'calendar__day--band', band && !prev && 'calendar__day--band-l', band && !nextB && 'calendar__day--band-r', isStart && 'calendar__day--start', isEnd && 'calendar__day--end')}
                    data-date={key(d)} aria-current={same(d, today) ? 'date' : undefined} onMouseEnter={() => setHover(d)}
                    disabled={disabled} aria-pressed={selected} aria-label={d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })}
                    onClick={() => pick(d)}>
                    <span className="calendar__day-body">
                      <span>{String(d.getDate()).padStart(2, '0')}</span>
                      {!!markers?.length && <span className="calendar__dots">{markers.map((m, i) => <span key={i} className={cx('calendar__dot', m !== 'primary' && `calendar__dot--${m}`)} />)}</span>}
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    );
  }

  const isMonths = view === 'months';
  const years = Array.from({ length: 12 }, (_, i) => yearBase - 4 + i);
  const cells = isMonths ? MONTHS.map((m, i) => ({ key: m, label: m, selected: i === cursor.getMonth(), pick: () => { setCursor(new Date(year, i, 1)); setView('month'); } }))
    : years.map((y) => ({ key: String(y), label: String(y), selected: y === year, pick: () => { setCursor(new Date(y, cursor.getMonth(), 1)); setYearBase(y); setView('months'); } }));
  return (
    <div className={cx('calendar', isMonths ? 'calendar--months' : 'calendar--years', className)} {...rest}>
      <div className="calendar__nav">
        {arrow(-1, isMonths ? 'Ano anterior' : 'Anos anteriores', () => isMonths ? setCursor(new Date(year - 1, cursor.getMonth(), 1)) : setYearBase(yearBase - 12))}
        <Button variant="subtle" size="xs" onClick={() => { if (isMonths) { setYearBase(year); setView('years'); } else setView('months'); }}>
          {isMonths ? String(year) : `${years[0]} - ${years[years.length - 1]}`}
        </Button>
        {arrow(1, isMonths ? 'Próximo ano' : 'Próximos anos', () => isMonths ? setCursor(new Date(year + 1, cursor.getMonth(), 1)) : setYearBase(yearBase + 12))}
      </div>
      <div className="calendar__grid">
        {[0, 1, 2].map((r) => (
          <div className="calendar__row" key={r}>
            {cells.slice(r * 4, r * 4 + 4).map((c) => (
              <button key={c.key} type="button" className="calendar__item" aria-pressed={c.selected} onClick={c.pick}>{c.label}</button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export type CalendarEventType = 'evento' | 'nacional' | 'estadual' | 'municipal';
export interface CalendarEvent { type?: CalendarEventType; title: string; time?: string }

export interface CalendarDayProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClick'> {
  day: number | string;
  events?: CalendarEvent[];
  /** Figma: Variants=Active. */
  active?: boolean;
  /** Figma: Variants=disable. */
  disabled?: boolean;
  onSelect?: () => void;
}

/** Célula de agenda 144×144 (Figma calendar-day 12694:2522). */
export function CalendarDay({ day, events = [], active, disabled, onSelect, className, ...rest }: CalendarDayProps) {
  const interactive = !disabled && !!onSelect;
  return (
    <div className={cx('calendar-day', interactive && 'calendar-day--interactive', active && 'calendar-day--active', disabled && 'calendar-day--disabled', className)}
      role={interactive ? 'button' : undefined} tabIndex={interactive ? 0 : undefined} aria-pressed={interactive ? !!active : undefined} aria-disabled={disabled || undefined}
      onClick={interactive ? onSelect : undefined}
      onKeyDown={interactive ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect?.(); } } : undefined} {...rest}>
      <div className="calendar-day__head"><span className="calendar-day__num">{typeof day === 'number' ? String(day).padStart(2, '0') : day}</span></div>
      {!disabled && events.length > 0 && (
        <div className="calendar-day__events">
          {events.map((ev, i) => (
            <div className="calendar-day__event" key={i}>
              <span className={cx('calendar-day__bar', ev.type && ev.type !== 'evento' && `calendar-day__bar--${ev.type}`)} />
              <span className="calendar-day__info">
                <span className="calendar-day__title">{ev.title}</span>
                {ev.time && <span className="calendar-day__time">{ev.time}</span>}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/** Semana de agenda: 7 CalendarDay com gap 8 (Figma calendar-week 18819:2907). */
export function CalendarWeek({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('calendar-week', className)} {...rest} />;
}
