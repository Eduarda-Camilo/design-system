import { Icon, type IconSlot } from '../../icons/Icon';
import type { HTMLAttributes, ReactNode } from 'react';
import '../../../components/ListSectionItem/ListSectionItem.css';
import { cx } from '../../utils';
import { IconButton } from '../Button';
import { Checkbox } from '../Checkbox';
import { Toggle } from '../Toggle';

export interface ListSectionItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma: Visual = Icon (ícone + rótulo) ou Avatar (passe o nó em `avatar`). */
  visualIcon?: IconSlot;
  visualLabel?: ReactNode;
  avatar?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  description2?: ReactNode;
  /** Tag (nó já renderizado). */
  tag?: ReactNode;
  selected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
  selectLabel?: string;
  enabled?: boolean;
  onEnabledChange?: (enabled: boolean) => void;
  toggleLabel?: string;
  onMore?: () => void;
  moreLabel?: string;
}

/** List Section Item (Figma 1537:4807). */
export function ListSectionItem({ visualIcon, visualLabel, avatar, title, description, description2, tag, selected, onSelectedChange, selectLabel = 'Selecionar item', enabled, onEnabledChange, toggleLabel = 'Ativar item', onMore, moreLabel = 'Mais opções', className, ...rest }: ListSectionItemProps) {
  return (
    <div className={cx('list-item', className)} {...rest}>
      <div className="list-item__main">
        <Checkbox aria-label={selectLabel} checked={selected} onChange={(e) => onSelectedChange?.(e.target.checked)} readOnly={selected !== undefined && !onSelectedChange} />
        <div className="list-item__body">
          {avatar ?? ((visualIcon || visualLabel) && (
            <div className="list-item__visual">
              <Icon className="list-item__icon" name={visualIcon ?? 'add'} />
              {visualLabel && <span className="list-item__visual-label">{visualLabel}</span>}
            </div>
          ))}
          <div className="list-item__text">
            <h3 className="list-item__title">{title}</h3>
            {description && <p className="list-item__description">{description}</p>}
            {description2 && <p className="list-item__description2">{description2}</p>}
          </div>
          {tag}
        </div>
      </div>
      <Toggle size="xs" aria-label={toggleLabel} checked={enabled} onChange={(e) => onEnabledChange?.(e.target.checked)} readOnly={enabled !== undefined && !onEnabledChange} />
      <IconButton className="list-item__more" aria-label={moreLabel} onClick={onMore} iconClassName="list-item__more-icon" icon={'more_vert'} />
    </div>
  );
}
