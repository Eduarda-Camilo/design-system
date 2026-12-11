import { Icon, type IconSlot } from '../../icons/Icon';
import { useState, type HTMLAttributes, type ReactNode } from 'react';
import '../../../components/Header/Header.css';
import { cx } from '../../utils';
import { Avatar } from '../Avatar';
import { Button, IconButton } from '../Button';
import { Logo } from '../Logo';
import { Tooltip } from '../Tooltip';

/* ---------- Button Header / Dark-Light (21600:1239 / 21600:1924) ---------- */
export interface HeaderButtonProps extends Omit<HTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Ícone MUI (18px). */
  icon?: IconSlot;
  /** Texto curto no lugar do ícone (ex.: "PT"). Figma: Default-text. */
  text?: string;
  /** Rótulo acessível e do tooltip (aparece no hover/foco). */
  label: string;
  /** Figma: Tipo = Header (40) | Menu (34) | header-mob (40). `mobile-menu` = 48 (Menu Mobile). */
  kind?: 'menu' | 'header' | 'mobile-menu';
  /** Figma: Click. */
  selected?: boolean;
  /** Mostra o tooltip. Padrão true. */
  tooltip?: boolean;
}
export function HeaderButton({ icon, text, label, kind = 'menu', selected, tooltip = true, className, ...rest }: HeaderButtonProps) {
  const btn = (
    <button type="button" className="header-button__action" aria-label={label} aria-pressed={selected} {...rest}>
      {text ? <span className="header-button__text">{text}</span> : <Icon className="header-button__icon" name={icon ?? 'face'} />}
    </button>
  );
  return (
    <span className={cx('header-button', `header-button--${kind}`, selected && 'header-button--selected', className)}>
      {tooltip ? <Tooltip content={label} placement="bottom-center">{btn}</Tooltip> : btn}
    </span>
  );
}

/** Dark-Light (21600:1924): alterna o tema claro/escuro. */
export function ThemeToggleButton({ dark, onToggle, kind = 'header', ...rest }: { dark?: boolean; onToggle?: () => void; kind?: HeaderButtonProps['kind'] } & Partial<HeaderButtonProps>) {
  return <HeaderButton kind={kind} icon={dark ? 'light_mode' : 'dark_mode'} label={dark ? 'Tema claro' : 'Tema escuro'} onClick={onToggle} {...rest} />;
}

/* ---------- Perfil + Minha conta (24286:18563) ---------- */
export interface HeaderProfileOption { id: string; label: string; icon?: IconSlot }
export interface HeaderProfileProps extends HTMLAttributes<HTMLDivElement> {
  profiles: HeaderProfileOption[];
  value: string;
  onValueChange?: (id: string) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  userName?: string;
  userEmail?: string;
  avatarSrc?: string;
  /** Texto do botão (padrão: rótulo do perfil ativo). Ex.: "Nome da Empresa - 00.000.000/0001-00". */
  label?: string;
  onAccount?: () => void;
  onAdmin?: () => void;
  /** Conteúdo extra entre os perfis e as ações (ex.: pesquisa de empresa). */
  extra?: ReactNode;
}
export function HeaderProfile({ profiles, value, onValueChange, open, defaultOpen = false, onOpenChange, userName = 'Nome do Usuário Exemplo', userEmail = 'usuario@email.com.br', avatarSrc, label, onAccount, onAdmin, extra, className, ...rest }: HeaderProfileProps) {
  const [inner, setInner] = useState(defaultOpen);
  const isOpen = open ?? inner;
  const set = (v: boolean) => { setInner(v); onOpenChange?.(v); };
  const active = profiles.find((p) => p.id === value) ?? profiles[0];
  return (
    <div className={cx('header-profile', isOpen && 'header-profile--open', className)} {...rest}
      onKeyDown={(e) => { if (e.key === 'Escape' && isOpen) set(false); }}>
      <div className="header-glass">
        <button type="button" className="header-profile__trigger" aria-expanded={isOpen} aria-haspopup="dialog" onClick={() => set(!isOpen)}>
          <Icon className="header-profile__icon" name={active.icon ?? 'face'} />
          <span className="header-profile__label">{label ?? active.label}</span>
        </button>
      </div>
      {isOpen && (
        <div className="header-profile__panel">
          <div className="account-panel" role="dialog" aria-label="Minha conta">
            <div className="account-panel__user">
              <Avatar size="md" src={avatarSrc} initials={userName.slice(0, 2).toUpperCase()} />
              <div className="account-panel__names"><p className="account-panel__name">{userName}</p><p className="account-panel__email">{userEmail}</p></div>
            </div>
            <div className="account-panel__profiles" role="group" aria-label="Perfis">
              {profiles.map((p) => (
                <button key={p.id} type="button" className="account-chip" aria-pressed={p.id === value} onClick={() => onValueChange?.(p.id)}>
                  <Icon className="account-chip__icon" name={p.icon ?? 'face'} />{p.label}
                </button>
              ))}
            </div>
            {extra}
            <div className="account-panel__actions">
              <Button variant="filled" size="xs" onClick={onAccount}>Minha conta</Button>
              <Button variant="subtle" size="xs" onClick={onAdmin}>Painel administrativo</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Menu Desk (21765:12693): grupo de ações + avatar ---------- */
export type HeaderMenuAction = Omit<HeaderButtonProps, 'kind'>;
export interface HeaderMenuProps extends HTMLAttributes<HTMLDivElement> {
  actions: HeaderMenuAction[];
  avatarSrc?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}
export function HeaderMenu({ actions, avatarSrc, open, defaultOpen = false, onOpenChange, className, ...rest }: HeaderMenuProps) {
  const [inner, setInner] = useState(defaultOpen);
  const isOpen = open ?? inner;
  return (
    <div className={cx('header__end', className)} {...rest}>
      {isOpen && <div className="header-glass" role="toolbar" aria-label="Ações do cabeçalho">{actions.map((a) => <HeaderButton key={a.label} kind="menu" {...a} />)}</div>}
      <button type="button" aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={isOpen} onClick={() => { setInner(!isOpen); onOpenChange?.(!isOpen); }}
        style={{ appearance: 'none', border: 0, background: 'none', padding: 0, cursor: 'pointer', borderRadius: '50%' }}>
        <Avatar size="sm" src={avatarSrc} initials="U" notification />
      </button>
    </div>
  );
}

/* ---------- Menu Mobile (23456:7402) ---------- */
export interface HeaderMobileMenuItem { id: string; label: string; icon?: IconSlot; current?: boolean; onClick?: () => void }
export interface HeaderMobileMenuProps extends HTMLAttributes<HTMLDivElement> {
  items: HeaderMobileMenuItem[];
  tools?: HeaderMenuAction[];
  /** DECISÃO PROVISÓRIA (o Figma não mostra o botão de abrir/fechar): com `collapsible` aparece um botão de ícone (menu/close) que mostra e esconde o painel. */
  collapsible?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}
export function HeaderMobileMenu({ items, tools, collapsible, open, defaultOpen = false, onOpenChange, className, ...rest }: HeaderMobileMenuProps) {
  const [inner, setInner] = useState(defaultOpen);
  const isOpen = !collapsible || (open ?? inner);
  return (
    <div className={cx('header-mobile-menu', collapsible && 'header-mobile-menu--collapsible', className)} {...rest}>
      {isOpen && <nav className="header-mobile-menu__list" aria-label="Iniciativas">
        {items.map((i) => (
          <button key={i.id} type="button" className="header-mobile-menu__item" aria-current={i.current || undefined} onClick={i.onClick}>
            {i.icon && <Icon className="header-profile__icon" name={i.icon} style={{ color: 'inherit' }} />}{i.label}
          </button>
        ))}
      </nav>}
      {isOpen && tools && <div className="header-mobile-menu__tools">{tools.map((a) => <HeaderButton key={a.label} kind="mobile-menu" {...a} />)}</div>}
      {collapsible && <IconButton className="header-mobile-menu__toggle" icon={isOpen ? 'close' : 'menu'} aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={isOpen} onClick={() => { setInner(!isOpen); onOpenChange?.(!isOpen); }} />}
    </div>
  );
}

/* ---------- Header (1165:1239) ---------- */
export interface HeaderProps extends HTMLAttributes<HTMLElement> {
  /** Figma: Devices. */
  device?: 'desktop' | 'notebook' | 'tablet' | 'mobile';
  /** Lado direito (Perfil, Dark-Light, Menu…). */
  children?: ReactNode;
}
/** Header (Figma 1165:1239): logo à esquerda (Large no Desktop, Medium nos demais) e ações à direita. */
export function Header({ device = 'desktop', children, className, ...rest }: HeaderProps) {
  return (
    <header className={cx('header', device !== 'desktop' && `header--${device}`, className)} {...rest}>
      <Logo size={device === 'desktop' ? 'lg' : 'md'} />
      <div className="header__end">{children}</div>
    </header>
  );
}
