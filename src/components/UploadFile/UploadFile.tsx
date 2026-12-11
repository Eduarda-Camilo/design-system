import { Icon } from '../../icons/Icon';
import { useId, useRef, useState, type DragEvent, type HTMLAttributes, type ReactNode } from 'react';
import '../../../components/Field/Field.css';
import '../../../components/UploadFileModal/UploadFileModal.css';
import { cx } from '../../utils';
import { IconButton } from '../Button';
import { FieldLabel } from '../Field';
import { ProgressBar } from '../ProgressBar';

export interface UploadItem { id: string; name: string; size?: number; /** 0–100 */ progress: number }
export interface UploadFileProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  label?: ReactNode;
  required?: boolean;
  /** Arquivos já enviados/em envio (controlado pelo app). */
  files?: UploadItem[];
  /** Chamado com os arquivos escolhidos (clique ou arrastar). */
  onFiles?: (files: File[]) => void;
  onRemove?: (id: string) => void;
  accept?: string;
  multiple?: boolean;
  /** Tamanho máximo em bytes; arquivos maiores são recusados com mensagem. */
  maxSize?: number;
  dropText?: ReactNode;
  formatInfo?: ReactNode;
  disabled?: boolean;
}

const kb = (n?: number) => (n === undefined ? '' : n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

/** Upload File (Figma 18647:26131): zona de soltar + lista de arquivos com progresso. */
export function UploadFile({ label, required, files = [], onFiles, onRemove, accept = '.jpeg,.jpg,.png,.pdf', multiple = true, maxSize, dropText = 'Solte seu arquivo aqui ou clique para selecionar', formatInfo = 'Formatos JPEG, PNG, PDF', disabled, className, ...rest }: UploadFileProps) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);
  const [err, setErr] = useState('');
  const take = (list: FileList | null) => {
    if (!list) return;
    const all = Array.from(list);
    const ok = maxSize ? all.filter((f) => f.size <= maxSize) : all;
    setErr(ok.length < all.length ? 'Alguns arquivos excedem o tamanho máximo.' : '');
    if (ok.length) onFiles?.(multiple ? ok : ok.slice(0, 1));
  };
  const onDrop = (e: DragEvent) => { e.preventDefault(); setDrag(false); if (!disabled) take(e.dataTransfer.files); };
  return (
    <div className={cx('upload', className)} {...rest}>
      <div className="upload__drop-wrap">
        {label && <FieldLabel htmlFor={id} required={required}>{label}</FieldLabel>}
        <button type="button" className={cx('upload__zone', drag && 'upload__zone--drag')} disabled={disabled} onClick={() => input.current?.click()}
          onDragOver={(e) => { e.preventDefault(); if (!disabled) setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={onDrop}>
          <span className="upload__badge"><Icon className="upload__badge-icon" name={'cloud_upload'} /></span>
          <span className="upload__texts"><span className="upload__text">{dropText}</span><span className="upload__info">{formatInfo}</span></span>
        </button>
        <input ref={input} id={id} type="file" className="upload__input" accept={accept} multiple={multiple} disabled={disabled} tabIndex={-1} onChange={(e) => { take(e.target.files); e.target.value = ''; }} />
        {err && <span className="upload__error" role="alert">{err}</span>}
      </div>
      {files.map((f) => (
        <div key={f.id} className="upload__file">
          <div className="upload__file-row">
            <div className="upload__file-info"><span className="upload__file-name">{f.name}</span>{f.size !== undefined && <span className="upload__file-size">{kb(f.size)}</span>}</div>
            <IconButton className="upload__remove" aria-label={`Remover ${f.name}`} onClick={() => onRemove?.(f.id)} iconClassName="upload__badge-icon" icon={'close'} />
          </div>
          <ProgressBar layout="inline" value={f.progress} aria-label={`Envio de ${f.name}`} />
        </div>
      ))}
    </div>
  );
}
