import type { HTMLAttributes, ReactNode } from 'react';
import '../../../components/SectionHeader/SectionHeader.css';
import { cx } from '../../utils';
import { ActionIcon, IconButton } from '../Button';
import { Search } from '../Search';

export interface SectionHeaderProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: ReactNode;
  description?: ReactNode;
  /** Figma: Property 1 = Default | mobile. */
  device?: 'desktop' | 'mobile';
  /** Mostra a seta de voltar. */
  onBack?: () => void;
  backLabel?: string;
  /** Campo de pesquisa (controlável). */
  search?: boolean;
  searchPlaceholder?: string;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  /** Botão de filtro. */
  onFilter?: () => void;
  filterLabel?: string;
  /** Slot à direita (Figma: Slot box). */
  children?: ReactNode;
}

/** Section Header (Figma 24591:12975). */
export function SectionHeader({ title, description, device = 'desktop', onBack, backLabel = 'Voltar', search = true, searchPlaceholder = 'Pesquisar', searchValue, onSearchChange, onFilter, filterLabel = 'Filtrar', children, className, ...rest }: SectionHeaderProps) {
  return (
    <header className={cx('section-header', device === 'mobile' && 'section-header--mobile', className)} {...rest}>
      <div className="section-header__main">
        <div className="section-header__title-row">
          {onBack && <IconButton className="section-header__back" aria-label={backLabel} onClick={onBack} iconClassName="section-header__back-icon" icon={'arrow_back'} />}
          <h1 className="section-header__title">{title}</h1>
        </div>
        {description && <p className="section-header__description">{description}</p>}
      </div>
      <div className="section-header__end">
        {search && <Search size="sm" rowClassName="section-header__search" aria-label={searchPlaceholder} placeholder={searchPlaceholder} value={searchValue} onChange={(e) => onSearchChange?.(e.target.value)} />}
        {onFilter && <ActionIcon variant="filled" size="sm" icon={'filter_alt'} aria-label={filterLabel} onClick={onFilter} />}
        {children}
      </div>
    </header>
  );
}
