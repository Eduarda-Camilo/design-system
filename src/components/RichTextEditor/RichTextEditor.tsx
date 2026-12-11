import { Icon } from '../../icons/Icon';
import { useEffect, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import '../../../components/ScrollBars/ScrollBars.css';
import '../../../components/RichTextEditor/RichTextEditor.css';
import '../../../components/Table/Table.css';
import { cx } from '../../utils';
import { IconButton } from '../Button';
import { NumberButton } from '../NumberButton';

interface Opt { value: string; label: string; icon?: string; swatch?: string }
const BLOCKS: Opt[] = [{ value: 'p', label: 'Normal' }, { value: 'h1', label: 'Título 1' }, { value: 'h2', label: 'Título 2' }, { value: 'h3', label: 'Título 3' }, { value: 'blockquote', label: 'Citação' }];
const FONTS: Opt[] = ['Open Sans', 'Arial', 'Georgia', 'Times New Roman', 'Courier New'].map((f) => ({ value: f, label: f }));
const ALIGNS: Opt[] = [
  { value: 'justifyLeft', label: 'À esquerda', icon: 'format_align_left' }, { value: 'justifyCenter', label: 'Centralizado', icon: 'format_align_center' },
  { value: 'justifyRight', label: 'À direita', icon: 'format_align_right' }, { value: 'justifyFull', label: 'Justificado', icon: 'format_align_justify' },
];
/** Cores por token (Figma não define a paleta: palpite). */
const COLORS: Opt[] = [
  { value: 'var(--Text-Neutral-Neutral-900)', label: 'Padrão', swatch: 'var(--Text-Neutral-Neutral-900)' },
  { value: 'var(--Text-Primary-Primary-700)', label: 'Primária', swatch: 'var(--Background-Primary-Primary-600)' },
  { value: 'var(--Text-Neutral-Neutral-500)', label: 'Cinza', swatch: 'var(--Icon-Neutral-Neutral-500)' },
  { value: 'var(--Color-Primitives-Secondary-600)', label: 'Secundária', swatch: 'var(--Color-Primitives-Secondary-600)' },
  { value: 'var(--Color-Primitives-Sucess-500)', label: 'Sucesso', swatch: 'var(--Color-Primitives-Sucess-500)' },
];
const HIGHLIGHTS: Opt[] = [
  { value: 'transparent', label: 'Sem fundo', swatch: 'transparent' },
  { value: 'var(--Background-Primary-Overlay-Primary-Overlay-100)', label: 'Primária', swatch: 'var(--Background-Primary-Overlay-Primary-Overlay-100)' },
  { value: 'var(--Background-Secondary-Overlay-Secondary-Overlay-100)', label: 'Secundária', swatch: 'var(--Background-Secondary-Overlay-Secondary-Overlay-100)' },
  { value: 'var(--Background-Neutral-Overlay-Neutral-Overlay-100)', label: 'Cinza', swatch: 'var(--Background-Neutral-Overlay-Neutral-Overlay-100)' },
];
const CASES: Opt[] = [{ value: 'upper', label: 'MAIÚSCULAS' }, { value: 'lower', label: 'minúsculas' }, { value: 'title', label: 'Capitalizar' }];

/** Botão com menu (Figma _Main Container*, _Font Selector, _Color Picker Container*): 28 de altura, pad 4, r8, chevron 20. */
function Dropdown({ label, width, content, options, onPick, selected }: { label: string; width?: number; content: ReactNode; options: Opt[]; onPick: (o: Opt) => void; selected?: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const away = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', away); document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', away); document.removeEventListener('keydown', esc); };
  }, [open]);
  return (
    <div ref={ref} className="rte__dropdown" style={width ? { width } : undefined}>
      <button type="button" className="rte__btn rte__drop" aria-label={label} aria-haspopup="menu" aria-expanded={open} onMouseDown={(e) => e.preventDefault()} onClick={() => setOpen(!open)}>
        <span className="rte__drop-content">{content}</span>
        <Icon className="rte__icon" name="keyboard_arrow_down" />
      </button>
      {open && (
        <div role="menu" aria-label={label} className="table-options rte__menu" onMouseDown={(e) => e.preventDefault()}>
          {options.map((o) => (
            <button key={o.value} type="button" role="menuitem" className={cx('table-options__item', selected === o.value && 'rte__menu-item--on')} onClick={() => { onPick(o); setOpen(false); }}>
              {o.swatch && <span className="rte__swatch" style={{ background: o.swatch }} />}
              {o.icon && <Icon name={o.icon} size={18} />}
              <span>{o.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const Sep = () => <span className="rte__sep" aria-hidden="true" />;

export interface RichTextEditorProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** HTML inicial. */
  defaultValue?: string;
  onChange?: (html: string) => void;
  placeholder?: string;
  /** Rótulo acessível da área editável. */
  label?: string;
  height?: number | string;
}

/** Rich Text Editor (Figma 18536:24047): barra (desfazer/refazer | estilo | fonte | tamanho | S I U código link cor fundo caixa | imagem | alinhamento) + área editável (contentEditable). */
export function RichTextEditor({ defaultValue = '', onChange, placeholder = 'Placeholder', label = 'Editor de texto', height, className, style, ...rest }: RichTextEditorProps) {
  const area = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Record<string, boolean>>({});
  const [fontSize, setFontSize] = useState(12);
  const [block, setBlock] = useState(BLOCKS[0]);
  const [font, setFont] = useState(FONTS[0]);
  const [align, setAlign] = useState(ALIGNS[0]);
  const refresh = () => {
    const next: Record<string, boolean> = {};
    for (const c of ['bold', 'italic', 'underline']) { try { next[c] = document.queryCommandState(c); } catch { next[c] = false; } }
    setActive(next);
  };
  const emit = () => onChange?.(area.current?.innerHTML ?? '');
  const run = (command: string, arg?: string) => { area.current?.focus(); document.execCommand(command, false, arg); refresh(); emit(); };
  const size = (d: number) => { const n = Math.min(32, Math.max(8, fontSize + d)); setFontSize(n); if (area.current) area.current.style.fontSize = `${n}px`; };
  const wrapSelection = (fn: (t: string) => string) => { const t = window.getSelection()?.toString(); if (t) run('insertText', fn(t)); };
  const caseFn: Record<string, (t: string) => string> = { upper: (t) => t.toUpperCase(), lower: (t) => t.toLowerCase(), title: (t) => t.toLowerCase().replace(/(^|\s)\S/g, (m) => m.toUpperCase()) };
  const mdown = { onMouseDown: (e: React.MouseEvent) => e.preventDefault() };
  const iconBtn = (aria: string, icon: string, onClick: () => void) => (
    <IconButton className="rte__btn" icon={icon} iconClassName="rte__icon" aria-label={aria} title={aria} {...mdown} onClick={onClick} />
  );
  const btn = (aria: string, content: ReactNode, onClick: () => void, pressed?: boolean, cls?: string) => (
    <button type="button" className={cx('rte__btn', cls)} aria-label={aria} title={aria} aria-pressed={pressed} {...mdown} onClick={onClick}>{content}</button>
  );
  const ico = (n: string) => <Icon className="rte__icon" name={n} />;
  return (
    <div className={cx('rte', className)} style={{ ...(height !== undefined && { height }), ...style }} {...rest}>
      <div className="rte__toolbar" role="toolbar" aria-label="Formatação">
        <div className="rte__group rte__group--history" role="group">
          {iconBtn('Desfazer', 'replay', () => run('undo'))}
          {iconBtn('Refazer', 'forward_media', () => run('redo'))}
        </div>
        <Sep />
        <Dropdown label="Estilo do bloco" width={188} options={BLOCKS} selected={block.value} onPick={(o) => { setBlock(o); run('formatBlock', o.value); }}
          content={<><Icon className="rte__icon" name="notes" /><span>{block.label}</span></>} />
        <Sep />
        <Dropdown label="Fonte" width={180.5} options={FONTS} selected={font.value} onPick={(o) => { setFont(o); run('fontName', o.value); }}
          content={<><Icon className="rte__icon" name="title" /><span>{font.label}</span></>} />
        <Sep />
        <NumberButton size="xs" className="rte__size" aria-label="Tamanho da fonte" value={fontSize} min={8} max={32} decrementLabel="Diminuir fonte" incrementLabel="Aumentar fonte" onChange={(n) => size(n - fontSize)} />
        <Sep />
        <div className="rte__group rte__group--format" role="group">
          {btn('Negrito', <span className="rte__letter rte__letter--s">S</span>, () => run('bold'), !!active.bold)}
          {btn('Itálico', <span className="rte__letter rte__letter--i">I</span>, () => run('italic'), !!active.italic)}
          {btn('Sublinhado', <span className="rte__letter rte__letter--u">U</span>, () => run('underline'), !!active.underline)}
          {iconBtn('Código', 'code', () => { const t = window.getSelection()?.toString(); if (t) run('insertHTML', `<code>${t.replace(/</g, '&lt;')}</code>`); })}
          {iconBtn('Inserir link', 'link', () => { const u = window.prompt('Endereço do link'); if (u) run('createLink', u); })}
          <Dropdown label="Cor do texto" width={56} options={COLORS} onPick={(o) => run('foreColor', o.value)} content={<span className="rte__letter rte__letter--a">A</span>} />
          <Dropdown label="Cor de fundo" width={56} options={HIGHLIGHTS} onPick={(o) => run('hiliteColor', o.value)} content={ico('format_color_fill')} />
          <Dropdown label="Caixa do texto" width={56} options={CASES} onPick={(o) => wrapSelection(caseFn[o.value])} content={<span className="rte__letter rte__letter--a">Aa</span>} />
        </div>
        <Sep />
        <button type="button" className="rte__btn rte__image" aria-label="Imagem" {...mdown} onClick={() => { const u = window.prompt('Endereço da imagem'); if (u) run('insertImage', u); }}>
          <Icon className="rte__icon" name="add_photo_alternate" /><span>Imagem</span>
        </button>
        <Sep />
        <Dropdown label="Alinhamento" width={180.5} options={ALIGNS} selected={align.value} onPick={(o) => { setAlign(o); run(o.value); }}
          content={<><Icon className="rte__icon" name={align.icon!} /><span>{align.label}</span></>} />
      </div>
      <div ref={area} className="rte__area scrollbar scrollbar--vertical" contentEditable suppressContentEditableWarning role="textbox" aria-multiline="true" aria-label={label} data-placeholder={placeholder}
        dangerouslySetInnerHTML={{ __html: defaultValue }} onInput={emit} onKeyUp={refresh} onMouseUp={refresh} />
    </div>
  );
}
