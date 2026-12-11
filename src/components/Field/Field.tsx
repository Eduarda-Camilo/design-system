import { Icon, type IconSlot } from '../../icons/Icon';
import type { ReactNode } from 'react';
import '../../../components/Field/Field.css';
import { cx } from '../../utils';

export interface FieldLabelProps {
  htmlFor?: string;
  children: ReactNode;
  required?: boolean;
  /** Mostra o ícone de ajuda (12px). */
  help?: boolean;
  helpIcon?: IconSlot;
  helpLabel?: string;
  className?: string;
}

/** Rótulo dos campos (Figma "Label": texto + * obrigatório + ícone help). */
export function FieldLabel({ htmlFor, children, required, help, helpIcon = 'help', helpLabel = 'Ajuda', className }: FieldLabelProps) {
  return (
    <label className={cx('field__label', className)} htmlFor={htmlFor}>
      <span>{children}</span>
      {required && <span className="field__required" aria-hidden="true">*</span>}
      {help && <Icon className="field__help" role="img" aria-hidden={false} aria-label={helpLabel} name={helpIcon} />}
    </label>
  );
}
