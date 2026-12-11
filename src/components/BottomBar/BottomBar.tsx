import { useState, type ElementType, type HTMLAttributes } from 'react';
import '../../../components/BottomBar/BottomBar.css';
import { cx } from '../../utils';
import { ActionIcon } from '../Button';
import { Tooltip } from '../Tooltip';

export interface BottomBarItem {
  /** Nome acessível e texto do tooltip. */
  label: string;
  icon?: ElementType;
  onClick?: () => void;
}

export interface BottomBarProps extends HTMLAttributes<HTMLElement> {
  items: BottomBarItem[];
}

/** Botton Bar (Figma 991:7131): ações como Action Icon Light XS; no hover/foco viram MD com tooltip. */
export function BottomBar({ items, className, ...rest }: BottomBarProps) {
  const [active, setActive] = useState<number | null>(null);
  return (
    <nav aria-label="Ações" className={cx('bottom-bar', className)} {...rest}>
      {items.map((it, i) => {
        const on = active === i;
        return (
          <div key={i} className={cx('bottom-bar__item', on && 'bottom-bar__item--active')}
            onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(i)} onBlur={() => setActive(null)}>
            <Tooltip content={it.label} placement="top-center" open={on}>
              <ActionIcon variant="light" size={on ? 'md' : 'xs'} aria-label={it.label} icon={it.icon} onClick={it.onClick} />
            </Tooltip>
          </div>
        );
      })}
    </nav>
  );
}
