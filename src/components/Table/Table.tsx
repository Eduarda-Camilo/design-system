import { useEffect, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import '../../../components/Table/Table.css';
import { cx } from '../../utils';
import { ActionIcon } from '../Button';
import { Icon } from '../../icons/Icon';

export type TableProps = HTMLAttributes<HTMLDivElement>;
/** Raiz da tabela (div role=table para manter o layout flex do Figma). */
export function Table({ className, ...rest }: TableProps) {
  return <div role="table" className={cx('table', className)} {...rest} />;
}

export interface TableRowProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: State = Default | Secondary (zebra). */
  variant?: 'default' | 'secondary';
  /** Figma: State = Selected. */
  selected?: boolean;
  /** Linha clicável: ganha foco por teclado e `onClick`. */
  onSelect?: () => void;
}
/** Linha (Figma Linha 23481:2117): hover e selected-hover vêm do CSS. */
export function TableRow({ variant = 'default', selected, onSelect, className, onClick, onKeyDown, ...rest }: TableRowProps) {
  return (
    <div
      role="row"
      aria-selected={selected || undefined}
      tabIndex={onSelect ? 0 : undefined}
      className={cx('table-row', variant === 'secondary' && 'table-row--secondary', selected && 'table-row--selected', onSelect && 'table-row--interactive', className)}
      onClick={(e) => { onClick?.(e); onSelect?.(); }}
      onKeyDown={(e) => { onKeyDown?.(e); if (onSelect && (e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget) { e.preventDefault(); onSelect(); } }}
      {...rest}
    />
  );
}

export interface TableCellProps extends HTMLAttributes<HTMLDivElement> {
  /** Largura fixa (ex.: coluna de checkbox/ícone); sem ela a célula divide o espaço. */
  width?: number | string;
  align?: 'start' | 'center' | 'end';
}
/** Célula (slot): padding 4; recebe texto, ícone, checkbox, tag, avatar, progresso… */
export function TableCell({ width, align = 'start', className, style, ...rest }: TableCellProps) {
  return (
    <div role="cell" className={cx('table-cell', width !== undefined && 'table-cell--fixed', align !== 'start' && `table-cell--${align}`, className)}
      style={{ ...(width !== undefined ? { width } : null), ...style }} {...rest} />
  );
}

export interface TableCellTextProps { title: ReactNode; description?: ReactNode }
/** Variante Text (14/20 + 12/18). */
export function TableCellText({ title, description }: TableCellTextProps) {
  return (
    <span className="table-cell__text">
      <span className="table-cell__title">{title}</span>
      {description && <span className="table-cell__description">{description}</span>}
    </span>
  );
}

/** Variante Image (40×40, r8). */
export function TableCellImage({ src, alt = '' }: { src: string; alt?: string }) {
  return <img className="table-cell__image" src={src} alt={alt} />;
}

export interface TableContainerProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Cell = Off + Background. */
  background?: boolean;
  /** Figma: Cell = On (título do switch acima do conteúdo). */
  caption?: ReactNode;
}
/** Table Container (Figma 19004:24037): casca da célula. */
export function TableContainer({ background, caption, className, children, ...rest }: TableContainerProps) {
  return (
    <div className={cx('table-container', background && 'table-container--background', !!caption && 'table-container--captioned', className)} {...rest}>
      {caption && <span className="table-container__caption">{caption}</span>}
      {children}
    </div>
  );
}

export interface TableOption { label: string; /** Nome Material Symbols (Figma: item.add) */ icon?: string; onSelect?: () => void; disabled?: boolean }
export interface TableOptionsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> { options: TableOption[]; onPick?: (o: TableOption) => void }
/** Menu Options (Figma Options 19485:1460): pad 4, gap 4, r12; itens 34 de altura, pad 8, ícone 18 e texto 12/18. */
export function TableOptions({ options, onPick, className, ...rest }: TableOptionsProps) {
  return (
    <div role="menu" className={cx('table-options', className)} {...rest}>
      {options.map((o) => (
        <button key={o.label} type="button" role="menuitem" className="table-options__item" disabled={o.disabled} onClick={() => { o.onSelect?.(); onPick?.(o); }}>
          {o.icon && <Icon name={o.icon} size={18} />}
          <span>{o.label}</span>
        </button>
      ))}
    </div>
  );
}

export interface TableDropdownProps { options: TableOption[]; 'aria-label'?: string; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void; className?: string }
/** Célula Dropdown (Figma Variante=Dropdown 19485:621): Action Icon more_vert que abre o menu Options. */
export function TableDropdown({ options, 'aria-label': label = 'Mais opções', open, defaultOpen = false, onOpenChange, className }: TableDropdownProps) {
  const [inner, setInner] = useState(defaultOpen);
  const isOpen = open ?? inner;
  const ref = useRef<HTMLDivElement>(null);
  const set = (v: boolean) => { if (open === undefined) setInner(v); onOpenChange?.(v); };
  useEffect(() => {
    if (!isOpen) return;
    const away = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) set(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') set(false); };
    document.addEventListener('mousedown', away); document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', away); document.removeEventListener('keydown', esc); };
  });
  return (
    <div ref={ref} className={cx('table-dropdown', className)}>
      <ActionIcon variant="subtle" size="xs" icon="more_vert" aria-label={label} aria-haspopup="menu" aria-expanded={isOpen} onClick={() => set(!isOpen)} />
      {isOpen && <TableOptions options={options} onPick={() => set(false)} />}
    </div>
  );
}
