import { Icon, type IconSlot } from '../../icons/Icon';
import { useRef, useState, type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react';
import '../../../components/Tab/Tab.css';
import { cx } from '../../utils';
import { Badge } from '../Badge';

export interface TabItem { id: string; label: ReactNode; icon?: IconSlot; count?: number; disabled?: boolean }
export interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  tabs: TabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  /** Mostra o ícone (Figma: add 24). */
  showIcon?: boolean;
}

/** Tabs (Figma 12694:10195): tablist com setas/Home/End; a aba ativa recebe aria-selected. */
export function Tabs({ tabs, value, defaultValue, onChange, showIcon = true, className, ...rest }: TabsProps) {
  const [inner, setInner] = useState(defaultValue ?? tabs[0]?.id);
  const current = value ?? inner;
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const select = (id: string) => { setInner(id); onChange?.(id); };
  const onKey = (e: KeyboardEvent, i: number) => {
    const ok = (k: number) => !tabs[k]?.disabled;
    const first = tabs.findIndex((_, k) => ok(k));
    const last = tabs.map((_, k) => ok(k)).lastIndexOf(true);
    if (first < 0) return;
    const step = (d: 1 | -1) => { let k = i; for (let c = 0; c < tabs.length; c++) { k = (k + d + tabs.length) % tabs.length; if (ok(k)) return k; } return i; };
    let n: number;
    if (e.key === 'ArrowRight') n = step(1);
    else if (e.key === 'ArrowLeft') n = step(-1);
    else if (e.key === 'Home') n = first;
    else if (e.key === 'End') n = last;
    else return;
    e.preventDefault();
    refs.current[n]?.focus(); select(tabs[n].id);
  };
  return (
    <div role="tablist" className={cx('tabs', className)} {...rest}>
      {tabs.map((t, i) => (
        <button key={t.id} ref={(el) => { refs.current[i] = el; }} type="button" role="tab" id={`tab-${t.id}`} aria-selected={t.id === current} tabIndex={t.id === current ? 0 : -1} disabled={t.disabled} className="tab"
          onClick={() => select(t.id)} onKeyDown={(e) => onKey(e, i)}>
          {showIcon && <Icon className="tab__icon" name={t.icon ?? 'add'} />}
          <span>{t.label}</span>
          {t.count !== undefined && <Badge variant="success" count={t.count} />}
        </button>
      ))}
    </div>
  );
}
