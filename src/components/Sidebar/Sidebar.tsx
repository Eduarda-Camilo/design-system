import { Icon, type IconSlot } from '../../icons/Icon';
import { useState, type HTMLAttributes } from 'react';
import '../../../components/Sidebar/Sidebar.css';
import { cx } from '../../utils';
import { Tooltip } from '../Tooltip';

export interface SidebarButtonProps extends Omit<HTMLAttributes<HTMLButtonElement>, 'children'> {
  icon?: IconSlot;
  label: string;
  /** Figma: Property 1 = click. */
  selected?: boolean;
  /** Figma: Badge = true (número no selo). */
  badge?: number;
}
/** Button Sidebar (Figma 21592:599). */
export function SidebarButton({ icon = 'add', label, selected, badge, className, ...rest }: SidebarButtonProps) {
  return (
    <span className={cx('sidebar-button', className)}>
      <Tooltip content={label} placement="right-center">
        <button type="button" className="sidebar-button__action" aria-label={badge ? `${label} (${badge})` : label} aria-pressed={selected} {...rest}>
          <Icon className="sidebar-button__icon" name={icon} />
        </button>
      </Tooltip>
      {badge !== undefined && badge > 0 && <span className="sidebar-button__badge" aria-hidden="true">{badge > 99 ? '99+' : badge}</span>}
    </span>
  );
}

export interface SidebarItem extends Omit<SidebarButtonProps, 'selected'> { id: string }
export interface SidebarApp { id: string; label: string; icon?: IconSlot; onClick?: () => void }
export interface SidebarProps extends Omit<HTMLAttributes<HTMLElement>, 'onSelect'> {
  items: SidebarItem[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  /** Figma: Variant2 — lista de apps ao lado (aberta pelo botão de menu). */
  apps?: SidebarApp[];
  appsOpen?: boolean;
  onAppsOpenChange?: (open: boolean) => void;
  menuLabel?: string;
}

/** Sidebar (Figma 21592:856): botão de menu + grupo de ações; com `apps`, o menu abre a lista de apps. */
export function Sidebar({ items, selectedId, onSelect, apps, appsOpen, onAppsOpenChange, menuLabel = 'Menu', className, ...rest }: SidebarProps) {
  const [inner, setInner] = useState(false);
  const open = appsOpen ?? inner;
  const toggle = () => { setInner(!open); onAppsOpenChange?.(!open); };
  return (
    <nav aria-label="Barra lateral" className={cx('sidebar', className)} {...rest}>
      {apps && open && (
        <div className="sidebar__apps" role="menu" aria-label="Apps">
          {apps.map((a) => (
            <button key={a.id} type="button" role="menuitem" className="sidebar__app" onClick={a.onClick}>
              <Icon className="sidebar__app-icon" name={a.icon ?? 'add'} />{a.label}
            </button>
          ))}
        </div>
      )}
      <div className="sidebar__col">
        <div className="sidebar__group"><SidebarButton icon={'menu'} label={menuLabel} selected={apps ? open : undefined} aria-expanded={apps ? open : undefined} onClick={toggle} /></div>
        <div className="sidebar__group">
          {items.map(({ id, ...it }) => <SidebarButton key={id} selected={id === selectedId} onClick={() => onSelect?.(id)} {...it} />)}
        </div>
      </div>
    </nav>
  );
}
