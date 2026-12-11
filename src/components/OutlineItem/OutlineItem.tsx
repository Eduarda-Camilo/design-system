import { type IconSlot } from '../../icons/Icon';
import type { HTMLAttributes, ReactNode } from 'react';
import '../../../components/OutlineItem/OutlineItem.css';
import { cx } from '../../utils';
import { IconButton } from '../Button';

export type OutlineAction = 'move' | 'add-sub' | 'down' | 'up' | 'delete';
const ACTIONS: Record<OutlineAction, { icon: IconSlot; label: string }> = {
  move: { icon: 'swap_vert', label: 'Mover item' },
  'add-sub': { icon: 'switch_access_shortcut_add', label: 'Adicionar subitem' },
  down: { icon: 'subdirectory_arrow_right', label: 'Descer nível' },
  up: { icon: 'subdirectory_arrow_left', label: 'Subir nível' },
  delete: { icon: 'delete', label: 'Excluir' },
};

export interface OutlineItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  /** Figma: Nível 01–03. */
  level?: 1 | 2 | 3;
  /** Numeração ("1.", "1.1."…). */
  index?: ReactNode;
  children: ReactNode;
  /** Figma: Click (selecionado → mostra ações). */
  selected?: boolean;
  onSelectItem?: () => void;
  /** Ações visíveis quando selecionado (padrão: nível 1 = move/add-sub/down/delete; demais = move/add-sub/down/up/delete). */
  actions?: OutlineAction[];
  onAction?: (action: OutlineAction) => void;
}

/** Outline Item (Figma 24199:926): item de sumário com estados Default/Hover/Click e ações. */
export function OutlineItem({ level = 1, index, children, selected, onSelectItem, actions, onAction, className, ...rest }: OutlineItemProps) {
  const acts = actions ?? (level === 1 ? ['move', 'add-sub', 'down', 'delete'] : ['move', 'add-sub', 'down', 'up', 'delete']) as OutlineAction[];
  return (
    <div className={cx('outline-item', selected && 'outline-item--selected', className)} data-level={level} {...rest}>
      <div className="outline-item__row" role="button" tabIndex={0} aria-pressed={!!selected} onClick={onSelectItem}
        onKeyDown={(e) => { if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onSelectItem?.(); } }}>
        <span className="outline-item__label">{index !== undefined && <span>{index}</span>}<span>{children}</span></span>
        {selected && (
          <span className="outline-item__actions" role="group" aria-label="Ações do item">
            {acts.map((a) => (
              <IconButton key={a} className="outline-item__action" aria-label={ACTIONS[a].label} onClick={(e) => { e.stopPropagation(); onAction?.(a); }} iconClassName="outline-item__action-icon" icon={ACTIONS[a].icon} />
            ))}
          </span>
        )}
      </div>
    </div>
  );
}
