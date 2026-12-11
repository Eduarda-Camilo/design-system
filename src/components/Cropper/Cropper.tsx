import { Icon, type IconSlot } from '../../icons/Icon';
import { useRef, useState, type HTMLAttributes, type PointerEvent as RPointerEvent, type ReactNode } from 'react';
import '../../../components/Cropper/Cropper.css';
import { cx } from '../../utils';
import { Slider } from '../Slider';
import { Button, IconButton } from '../Button';

export interface CropperAction { label: ReactNode; icon?: IconSlot; variant?: 'subtle' | 'filled'; onClick?: () => void }
export interface CropperValue { x: number; y: number; zoom: number }

export interface CropperProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'onChange' | 'defaultValue'> {
  title: ReactNode;
  description?: ReactNode;
  /** Imagem a recortar; sem ela mostra o ícone de câmera (Figma: "Alterar/Atualize sua foto"). */
  src?: string;
  /** Mostra a linha de zoom (Figma: "Visualize sua nova foto"). */
  zoomable?: boolean;
  value?: CropperValue;
  defaultValue?: CropperValue;
  onChange?: (v: CropperValue) => void;
  onClose?: () => void;
  /** Botões (2 lado a lado, SM). */
  actions?: CropperAction[];
}

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

/** Cropper (Figma 12694:9703): arraste a imagem e use o zoom (−/+ ou controle) para enquadrar no círculo. */
export function Cropper({ title, description, src, zoomable, value, defaultValue = { x: 0, y: 0, zoom: 1 }, onChange, onClose, actions = [], className, ...rest }: CropperProps) {
  const [inner, setInner] = useState<CropperValue>(defaultValue);
  const v = value ?? inner;
  const set = (n: CropperValue) => { if (value === undefined) setInner(n); onChange?.(n); };
  const drag = useRef<{ px: number; py: number; x: number; y: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const down = (e: RPointerEvent) => { if (!src) return; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); drag.current = { px: e.clientX, py: e.clientY, x: v.x, y: v.y }; setDragging(true); };
  const move = (e: RPointerEvent) => { const d = drag.current; if (!d) return; set({ ...v, x: d.x + e.clientX - d.px, y: d.y + e.clientY - d.py }); };
  const up = () => { drag.current = null; setDragging(false); };
  const zoomBy = (dz: number) => set({ ...v, zoom: clamp(+(v.zoom + dz).toFixed(2), 1, 3) });
  return (
    <div className={cx('cropper', className)} {...rest}>
      <div className="cropper__header">
        <div className="cropper__heading">
          <h2 className="cropper__title">{title}</h2>
          {description && <p className="cropper__description">{description}</p>}
        </div>
        <IconButton className="cropper__close" aria-label="Fechar" onClick={onClose} iconClassName="cropper__icon" icon={'close'} />
      </div>
      <div className={cx('cropper__stage', dragging && 'cropper__stage--dragging')} data-testid="cropper-stage"
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        {src ? <img className="cropper__image" src={src} alt="" style={{ transform: `translate(-50%, -50%) translate(${v.x}px, ${v.y}px) scale(${v.zoom})`, height: '100%' }} />
          : <Icon className="cropper__placeholder" name={'photo_camera'} />}
      </div>
      {zoomable && (
        <div className="cropper__zoom">
          <IconButton className="cropper__zoom-btn" aria-label="Diminuir zoom" onClick={() => zoomBy(-0.1)} iconClassName="cropper__icon" icon={'remove'} />
          <Slider className="cropper__range" min={1} max={3} step={0.01} value={v.zoom} aria-label="Zoom" onChange={(zoom) => set({ ...v, zoom })} />
          <IconButton className="cropper__zoom-btn" aria-label="Aumentar zoom" onClick={() => zoomBy(0.1)} iconClassName="cropper__icon" icon={'add'} />
        </div>
      )}
      {!!actions.length && (
        <div className="cropper__actions">
          {actions.map((a, i) => <Button key={i} variant={a.variant ?? 'subtle'} size="sm" startIcon={a.icon} onClick={a.onClick}>{a.label}</Button>)}
        </div>
      )}
    </div>
  );
}
