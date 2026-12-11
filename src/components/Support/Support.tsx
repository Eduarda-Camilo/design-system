import { useState, type FormEvent, type HTMLAttributes, type ReactNode } from 'react';
import '../../../components/Support/Support.css';
import { cx } from '../../utils';
import { Button, IconButton } from '../Button';
import { TextArea } from '../TextArea';
import { TextInput } from '../TextInput';

export interface SupportValues { name: string; email: string; subject: string; message: string }
export interface SupportProps extends Omit<HTMLAttributes<HTMLFormElement>, 'onSubmit' | 'title'> {
  title?: ReactNode;
  description?: ReactNode;
  onClose?: () => void;
  onSubmit?: (values: SupportValues) => void;
  submitLabel?: string;
  maxLength?: number;
}

/** Suporte (Figma 20738:7304): formulário "Conte com a gente". Campos obrigatórios; envia os valores em onSubmit. */
export function Support({ title = 'Conte com a gente', description = 'Nos conte o que aconteceu e responderemos o mais rápido possível.', onClose, onSubmit, submitLabel = 'Enviar', maxLength = 500, className, ...rest }: SupportProps) {
  const [v, setV] = useState<SupportValues>({ name: '', email: '', subject: '', message: '' });
  const set = (k: keyof SupportValues) => (e: { target: { value: string } }) => setV((p) => ({ ...p, [k]: e.target.value }));
  const submit = (e: FormEvent) => { e.preventDefault(); onSubmit?.(v); };
  return (
    <form className={cx('support', className)} onSubmit={submit} aria-label={typeof title === 'string' ? title : undefined} {...rest}>
      <div className="support__header">
        <div className="support__heading"><h2 className="support__title">{title}</h2><p className="support__description">{description}</p></div>
        {onClose && <IconButton className="support__close" aria-label="Fechar" onClick={onClose} iconClassName="support__close-icon" icon={'close'} />}
      </div>
      <div className="support__form">
        <div className="support__fields">
          <TextInput rowClassName="support__field" size="lg" label="Nome" required placeholder="Seu nome" value={v.name} onChange={set('name')} />
          <TextInput rowClassName="support__field" size="lg" label="E-mail" required type="email" placeholder="seu@email.com" value={v.email} onChange={set('email')} />
          <TextInput rowClassName="support__field" size="lg" label="Assunto" required placeholder="Assunto" value={v.subject} onChange={set('subject')} />
          <TextArea label="Descreva o que aconteceu" required maxLength={maxLength} showCounter placeholder="Antes de começar, descreva o que aconteceu" value={v.message} onChange={set('message')} />
        </div>
        <Button type="submit" variant="filled" size="md">{submitLabel}</Button>
      </div>
    </form>
  );
}
