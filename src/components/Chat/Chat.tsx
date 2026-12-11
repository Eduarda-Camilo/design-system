import { Icon, type IconSlot } from '../../icons/Icon';
import { useEffect, useRef, useState, type HTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from 'react';
import '../../../components/Chat/Chat.css';
import { cx } from '../../utils';
import { IconButton } from '../Button';
import { Search } from '../Search';
import { Tag } from '../Tag';

/* ───────────── botão do menu de ação da mensagem (.button_chat 6096:15021) ───────────── */
export type ChatActionName = 'listen' | 'copy' | 'like' | 'dislike';
const ACTION_ICONS: Record<ChatActionName, { icon: IconSlot; label: string }> = {
  listen: { icon: 'brand_awareness', label: 'Ouvir resposta' },
  copy: { icon: 'content_copy', label: 'Copiar' },
  like: { icon: 'thumb_up', label: 'Gostei' },
  dislike: { icon: 'thumb_down', label: 'Não gostei' },
};
export interface ChatActionButtonProps extends Omit<HTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Qual ação do menu da mensagem. Ignorado se `icon` for passado. */
  action?: ChatActionName;
  icon?: IconSlot;
  label?: string;
  /** Figma: Variant = Click. */
  pressed?: boolean;
}
export function ChatActionButton({ action = 'copy', icon, label, pressed, className, ...rest }: ChatActionButtonProps) {
  const a = ACTION_ICONS[action];
  return (
    <button type="button" className={cx('chat-action', className)} aria-label={label ?? a.label} aria-pressed={pressed} {...rest}>
      <Icon className="chat-action__icon" name={icon ?? a.icon} />
    </button>
  );
}

/** Linha com os quatro botões do menu da mensagem (104×26). */
export function ChatBubbleActions({ onAction, className }: { onAction?: (a: ChatActionName) => void; className?: string }) {
  return (
    <div className={cx('chat-bubble__actions', className)} role="toolbar" aria-label="Ações da mensagem">
      {(Object.keys(ACTION_ICONS) as ChatActionName[]).map((a) => <ChatActionButton key={a} action={a} onClick={() => onAction?.(a)} />)}
    </div>
  );
}

/** Chip de link (Tags do bubble: ícone link + texto). */
export function ChatChip({ children, href, onClick, icon = 'link' }: { children: ReactNode; href?: string; onClick?: () => void; icon?: IconSlot }) {
  const tag = <Tag fill="overlay-200" iconLeft icon={icon} className="chat-chip">{children}</Tag>;
  if (href) return <a className="chat-chip-link" href={href} target="_blank" rel="noreferrer" onClick={onClick}>{tag}</a>;
  if (onClick) return <button type="button" className="chat-chip-link" onClick={onClick}>{tag}</button>;
  return tag;
}

/* ───────────── bubble (6096:14960) ───────────── */
export type ChatBubbleVariant = 'user' | 'nai' | 'default' | 'load' | 'file' | 'audio' | 'audio-error';
const WAVE = [4, 6, 10, 18, 12, 10, 10, 6, 4, 6, 10, 18, 10, 10, 6, 10, 18, 18, 10, 10, 6, 4];
export interface ChatBubbleProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Figma: Variant (Referência = `default` com `tags`; "+ Menu" = `menu`). */
  variant?: ChatBubbleVariant;
  device?: 'desktop' | 'mobile';
  children?: ReactNode;
  /** "2 Fontes revisadas" (linha com seta). */
  sources?: ReactNode;
  sourcesOpen?: boolean;
  onSourcesToggle?: () => void;
  /** Figma: Referência — chips de referência (ex.: futuro.digital). */
  tags?: ReactNode[];
  /** Figma: "+ Menu" — mostra os botões de ação abaixo do balão. */
  menu?: boolean;
  onAction?: (a: ChatActionName) => void;
  /** File / Audio. */
  fileName?: string;
  fileType?: string;
  duration?: string;
  /** Audio: 0–1 (barras já reproduzidas). */
  progress?: number;
  onPlay?: () => void;
  /** Sem animação (testes/visual). */
  static?: boolean;
}
export function ChatBubble({ variant = 'default', device = 'desktop', children, sources, sourcesOpen, onSourcesToggle, tags, menu, onAction, fileName, fileType, duration = '0:59', progress = 0, onPlay, static: isStatic, className, ...rest }: ChatBubbleProps) {
  let content: ReactNode;
  if (variant === 'load') {
    content = <span className="chat-bubble__dots" role="status" aria-label="NAI está digitando"><i /><i /><i /></span>;
  } else if (variant === 'file') {
    content = (
      <div className="chat-media">
        <span className="chat-media__badge"><Icon className="chat-media__icon" name={'attach_file'} /></span>
        <div className="chat-media__col"><span className="chat-media__name">{fileName}</span><span className="chat-media__meta">{fileType}</span></div>
      </div>
    );
  } else if (variant === 'audio' || variant === 'audio-error') {
    const err = variant === 'audio-error';
    const played = Math.max(1, Math.ceil(progress * WAVE.length));
    content = (
      <div className="chat-media">
        {err
          ? <span className="chat-media__badge chat-media__badge--error"><Icon className="chat-media__icon" name={'cancel'} /></span>
          : <button type="button" className="chat-media__badge" aria-label="Reproduzir áudio" onClick={onPlay}><Icon className="chat-media__icon" name={'play_arrow'} /></button>}
        <div className="chat-media__col">
          <div className="chat-wave" aria-hidden="true">{WAVE.map((h, i) => <i key={i} style={{ height: h }} {...(i < played ? { 'data-played': '' } : {})} />)}</div>
          <span className="chat-media__meta">{err ? (children ?? 'Até 2 minutos, combinado?') : duration}</span>
        </div>
      </div>
    );
  } else {
    content = (
      <>
        {sources && (
          <button type="button" className="chat-bubble__sources" aria-expanded={!!sourcesOpen} onClick={onSourcesToggle}>
            <span>{sources}</span><Icon className="chat-bubble__sources-icon" name={'keyboard_arrow_down'} />
          </button>
        )}
        <p className="chat-bubble__text">{children}</p>
        {tags && tags.length > 0 && <div className="chat-bubble__tags">{tags.map((t, i) => <span key={i}>{typeof t === 'string' ? <ChatChip>{t}</ChatChip> : t}</span>)}</div>}
      </>
    );
  }
  return (
    <div className={cx('chat-bubble', `chat-bubble--${variant}`, `chat-bubble--${device}`, isStatic && 'chat--static', className)} {...rest}>
      <div className="chat-bubble__body"><div className="chat-bubble__content">{content}</div></div>
      {menu && <ChatBubbleActions onAction={onAction} />}
    </div>
  );
}

/* ───────────── Map Bubble (16841:6376) / Image reference Bubble (17127:45668) ───────────── */
export interface ChatMapBubbleProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  address: ReactNode;
  /** Slot do mapa (300×131). */
  children?: ReactNode;
  linkLabel?: ReactNode;
  href?: string;
  menu?: boolean;
  onAction?: (a: ChatActionName) => void;
}
export function ChatMapBubble({ address, children, linkLabel = 'acessar google maps', href, menu, onAction, className, ...rest }: ChatMapBubbleProps) {
  return (
    <div className={cx('chat-map', className)} {...rest}>
      <div className="chat-map__content">
        <p className="chat-map__text">{address}</p>
        <div className="chat-map__map">{children}</div>
        <ChatChip href={href}>{linkLabel}</ChatChip>
      </div>
      {menu && <ChatBubbleActions onAction={onAction} />}
    </div>
  );
}
export interface ChatImageBubbleProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  src?: string;
  alt?: string;
  title: ReactNode;
  description?: ReactNode;
  linkLabel?: ReactNode;
  href?: string;
  menu?: boolean;
  onAction?: (a: ChatActionName) => void;
}
export function ChatImageBubble({ src, alt = '', title, description, linkLabel = 'Acessar material', href, menu, onAction, className, ...rest }: ChatImageBubbleProps) {
  return (
    <div className={cx('chat-image', className)} {...rest}>
      <div className="chat-image__content">
        {src ? <img className="chat-image__img" src={src} alt={alt} /> : <div className="chat-image__img" role="img" aria-label={alt || 'Imagem de referência'} />}
        <p className="chat-image__title">{title}</p>
        {description && <p className="chat-image__text">{description}</p>}
        <ChatChip href={href}>{linkLabel}</ChatChip>
      </div>
      {menu && <ChatBubbleActions onAction={onAction} />}
    </div>
  );
}

/* ───────────── opções do chat (.Menu Option Desktop 25522:18345 / .Chat Options 25522:18271) ───────────── */
export type ChatOption = 'default' | 'emoji' | 'anexo' | 'conversas';
const OPTION_ICONS: Record<ChatOption, { icon: IconSlot; label: string }> = {
  default: { icon: 'add', label: 'Mais opções' },
  emoji: { icon: 'mood', label: 'Emojis' },
  anexo: { icon: 'attach_file', label: 'Anexar arquivo' },
  conversas: { icon: 'dock_to_bottom', label: 'Conversas anteriores' },
};
export interface ChatMenuOptionProps extends Omit<HTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Figma: Option. */
  option?: ChatOption;
  /** Figma: Mode. */
  mode?: 'desktop' | 'mobile';
  /** Figma: State = click. */
  selected?: boolean;
  /** Substitui o ícone (ex.: microfone/enviar). */
  icon?: IconSlot;
  label?: string;
  disabled?: boolean;
}
export function ChatMenuOption({ option = 'default', mode = 'desktop', selected, icon, label, className, ...rest }: ChatMenuOptionProps) {
  const o = OPTION_ICONS[option];
  return (
    <button type="button" className={cx('chat-opt', mode === 'mobile' && 'chat-opt--mobile', className)} aria-label={label ?? o.label} aria-pressed={selected} {...rest}>
      <Icon className="chat-opt__icon" name={icon ?? o.icon} />
    </button>
  );
}
export interface ChatOptionsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  mode?: 'desktop' | 'mobile';
  active?: Exclude<ChatOption, 'default'> | null;
  onSelect?: (o: Exclude<ChatOption, 'default'>) => void;
}
/** Figma: .Chat Options — emoji, anexo e conversas (112×40 / 160×56). */
export function ChatOptions({ mode = 'desktop', active, onSelect, className, ...rest }: ChatOptionsProps) {
  return (
    <div className={cx('chat-panel', 'chat-options', mode === 'mobile' && 'chat-panel--mobile', className)} role="toolbar" aria-label="Opções do chat" {...rest}>
      {(['emoji', 'anexo', 'conversas'] as const).map((o) => <ChatMenuOption key={o} option={o} mode={mode} selected={active === o} onClick={() => onSelect?.(o)} />)}
    </div>
  );
}

/** Figma: .Close / .Widgets / .Iniciativas Second Menu (48×48, r12). */
export type ChatSecondMenuKind = 'close' | 'widgets' | 'iniciativas';
const SECOND_ICONS: Record<ChatSecondMenuKind, { icon: IconSlot; label: string }> = {
  close: { icon: 'arrow_back_ios', label: 'Voltar' },
  widgets: { icon: 'dashboard', label: 'Widgets' },
  iniciativas: { icon: 'menu', label: 'Iniciativas' },
};
export function ChatSecondMenuButton({ kind = 'widgets', selected, label, className, ...rest }: { kind?: ChatSecondMenuKind; selected?: boolean; label?: string } & Omit<HTMLAttributes<HTMLButtonElement>, 'children'>) {
  const s = SECOND_ICONS[kind];
  return <ChatMenuOption mode="mobile" icon={s.icon} label={label ?? s.label} selected={selected} className={className} {...rest} />;
}

/* ───────────── NAI: botão, load ───────────── */
/** Figma: .Load_Nai (13×6, três pontos; `frame` fixa o quadro 1–3, sem `frame` anima). */
export function ChatLoad({ frame, className }: { frame?: 1 | 2 | 3; className?: string }) {
  const [f, setF] = useState<number>(frame ?? 1);
  useEffect(() => {
    if (frame) { setF(frame); return; }
    const t = setInterval(() => setF((x) => (x % 3) + 1), 300);
    return () => clearInterval(t);
  }, [frame]);
  return <span className={cx('chat-load', className)} role="status" aria-label="Carregando">{[1, 2, 3].map((i) => <i key={i} {...(i <= f ? { 'data-on': '' } : {})} />)}</span>;
}
export interface ChatNaiButtonProps extends Omit<HTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Figma: Variant 11 — carregando (selo com os três pontos). */
  loading?: boolean;
  /** Figma: Variants 2–10 — selo com texto curto (ex.: "Nova!"). */
  badge?: ReactNode;
  label?: string;
}
/** Figma: .Action Icon Nai (36×36, Primary 700, r8). */
export function ChatNaiButton({ loading, badge, label = 'Abrir a NAI', className, ...rest }: ChatNaiButtonProps) {
  return (
    <button type="button" className={cx('chat-nai', className)} aria-label={label} {...rest}>
      <Icon className="chat-nai__icon" name={'auto_awesome'} />
      {(loading || badge) && <span className="chat-nai__badge">{loading ? <ChatLoad /> : badge}</span>}
    </button>
  );
}

/* ───────────── campo de mensagem (Search NAI 25522:18094) ───────────── */
export interface ChatInputProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'onChange' | 'value' | 'defaultValue'> {
  mode?: 'desktop' | 'mobile';
  value?: string;
  defaultValue?: string;
  onChange?: (v: string) => void;
  onSend?: (v: string) => void;
  onRecord?: () => void;
  onAddClick?: () => void;
  /** Slot acima do campo (painéis de emoji/anexo/conversas). */
  above?: ReactNode;
  /** Gravando áudio: mostra o tempo e "Enviar áudio". */
  recordingTime?: string;
}
export function ChatInput({ mode = 'desktop', value, defaultValue = '', onChange, onSend, onRecord, onAddClick, above, recordingTime, placeholder = 'Pergunte para a NAI', className, ...rest }: ChatInputProps) {
  const [inner, setInner] = useState(defaultValue);
  const v = value ?? inner;
  const ref = useRef<HTMLTextAreaElement>(null);
  useEffect(() => { const el = ref.current; if (el) { el.style.height = 'auto'; el.style.height = Math.min(el.scrollHeight, 144) + 'px'; } }, [v]);
  const send = () => { if (v.trim()) { onSend?.(v); if (value === undefined) setInner(''); } };
  return (
    <div className={cx('chat-input', mode === 'mobile' && 'chat-input--mobile', className)}>
      {above}
      <div className="chat-input__row">
        <ChatMenuOption option="default" mode={mode} onClick={onAddClick} />
        <div className="chat-input__field">
          {recordingTime ? (
            <span className="chat-input__rec"><span className="chat-input__time">{recordingTime}</span><span className="chat-input__hint">Enviar áudio</span></span>
          ) : (
            <textarea ref={ref} className="chat-input__text" rows={1} value={v} placeholder={placeholder} aria-label="Mensagem para a NAI"
              onChange={(e) => { setInner(e.target.value); onChange?.(e.target.value); }}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }} {...rest} />
          )}
        </div>
        <div className="chat-input__actions">
          <ChatMenuOption option="default" mode={mode} icon={'mic'} label="Gravar áudio" onClick={onRecord} selected={!!recordingTime} />
          <ChatMenuOption option="default" mode={mode} icon={'send'} label="Enviar mensagem" onClick={send} disabled={!v.trim() && !recordingTime} />
        </div>
      </div>
    </div>
  );
}

/* ───────────── painéis (.Box Emoji / .Anexo / .Conversas / .Iniciativas / .Widgets) ───────────── */
const EMOJIS = ['😀', '😁', '😂', '🤣', '😊', '😍', '😘', '😎', '🤔', '😅', '😢', '😭', '😡', '👍', '👎', '👏', '🙏', '💪', '🎉', '🔥', '❤️', '💡', '📚', '✅', '⭐', '🚀', '🎯', '📎', '✏️', '🧠', '🤝', '👋'];
export function ChatEmojiBox({ onSelect, mode = 'desktop', className, ...rest }: { onSelect?: (e: string) => void; mode?: 'desktop' | 'mobile' } & Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'>) {
  const [q, setQ] = useState('');
  return (
    <div className={cx('chat-panel', 'chat-emoji', mode === 'mobile' && 'chat-panel--mobile', className)} {...rest}>
      <Search size="sm" placeholder="Buscar emoji" aria-label="Buscar emoji" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="chat-emoji__grid" role="listbox" aria-label="Emojis">
        {EMOJIS.map((e) => <button key={e} type="button" role="option" aria-selected="false" className="chat-emoji__btn" onClick={() => onSelect?.(e)}>{e}</button>)}
      </div>
    </div>
  );
}
export function ChatAttachment({ name, type, onRemove, className, ...rest }: { name: ReactNode; type?: ReactNode; onRemove?: () => void } & Omit<HTMLAttributes<HTMLDivElement>, 'children'>) {
  return (
    <div className={cx('chat-panel', 'chat-attach', className)} {...rest}>
      <div className="chat-attach__row">
        <div className="chat-attach__file">
          <span className="chat-attach__thumb"><Icon className="chat-media__icon" name={'attach_file'} /></span>
          <div className="chat-media__col"><span className="chat-media__name">{name}</span><span className="chat-media__meta">{type}</span></div>
        </div>
        <IconButton className="chat-attach__close" aria-label="Remover anexo" onClick={onRemove} iconClassName="chat-media__icon" icon={'close'} />
      </div>
    </div>
  );
}
export interface ChatConversation { id: string; text: string; date: string }
export function ChatConversations({ items, onSelect, className, ...rest }: { items: ChatConversation[]; onSelect?: (id: string) => void } & Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'>) {
  return (
    <div className={cx('chat-panel', 'chat-convs', className)} {...rest}>
      <div className="chat-convs__list" role="list">
        {items.map((c) => (
          <button key={c.id} type="button" role="listitem" className="chat-convs__card" onClick={() => onSelect?.(c.id)}>
            <span className="chat-convs__text">{c.text}</span><span className="chat-convs__date">{c.date}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
export function ChatInitiatives({ items, onSelect, className, ...rest }: { items: string[]; onSelect?: (label: string) => void } & Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'>) {
  return (
    <div className={cx('chat-panel', 'chat-initiatives', className)} {...rest}>
      <div className="chat-initiatives__list" role="list">
        {items.map((l) => <button key={l} type="button" role="listitem" className="chat-initiatives__item" onClick={() => onSelect?.(l)}>{l}</button>)}
      </div>
    </div>
  );
}
/** Figma: .Widgets — contêiner (pad 4, r16, fundo Overlay 300) para os cards de widgets. */
export function ChatWidgetsPanel({ children, className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('chat-panel', 'chat-panel--mobile', className)} {...rest}>{children}</div>;
}
