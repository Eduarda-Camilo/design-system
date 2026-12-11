import type { HTMLAttributes, ReactNode } from 'react';
import '../../../components/Filter/Filter.css';
import { cx } from '../../utils';
import { Button, IconButton } from '../Button';

export interface FilterProps extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'children'> {
  title?: ReactNode;
  /** Opções do filtro (slot, gap 8). */
  children?: ReactNode;
  onClose?: () => void;
  onApply?: () => void;
  onClear?: () => void;
  applyLabel?: ReactNode;
  clearLabel?: ReactNode;
}

/** Filter (Figma 24451:2598): painel com opções, "Filtrar" (Filled XS) e "Limpar Filtro" (Subtle XS). */
export function Filter({ title = 'Filtro', children, onClose, onApply, onClear, applyLabel = 'Filtrar', clearLabel = 'Limpar Filtro', className, ...rest }: FilterProps) {
  return (
    <section aria-label={typeof title === 'string' ? title : 'Filtro'} className={cx('filter', className)} {...rest}>
      <div className="filter__header">
        <h2 className="filter__title">{title}</h2>
        <IconButton className="filter__close" aria-label="Fechar" onClick={onClose} iconClassName="filter__close-icon" icon={'close'} />
      </div>
      <div className="filter__options">{children}</div>
      <div className="filter__actions">
        <Button variant="filled" size="xs" fullWidth onClick={onApply}>{applyLabel}</Button>
        <Button variant="subtle" size="xs" fullWidth onClick={onClear}>{clearLabel}</Button>
      </div>
    </section>
  );
}
