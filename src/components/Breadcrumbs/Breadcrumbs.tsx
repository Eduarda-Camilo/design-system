import { Icon } from '../../icons/Icon';
import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import '../../../components/Breadcrumbs/Breadcrumbs.css';
import { cx } from '../../utils';

export interface BreadcrumbItem { label: ReactNode; href?: string; onClick?: () => void }

export interface BreadcrumbsProps extends HTMLAttributes<HTMLElement> {
  items: BreadcrumbItem[];
  /** md = 12/18 (Figma 94:7170); sm = 10/14 (Figma 25022:464). */
  size?: 'md' | 'sm';
  /** Acima deste número de itens, o miolo vira "…" (Figma mostra: início, início, …, atual). */
  maxItems?: number;
}

/** Breadcrumbs (Figma 94:7170). O último item é a página atual (aria-current=page). */
export function Breadcrumbs({ items, size = 'md', maxItems = 4, className, ...rest }: BreadcrumbsProps) {
  const collapsed = items.length > maxItems;
  const shown: (BreadcrumbItem | 'ellipsis')[] = collapsed
    ? [...items.slice(0, maxItems - 2), 'ellipsis', items[items.length - 1]]
    : items;
  return (
    <nav aria-label="Navegação estrutural" className={cx('breadcrumbs', `breadcrumbs--${size}`, className)} {...rest}>
      <ol className="breadcrumbs__list">
        {shown.map((it, i) => {
          const last = i === shown.length - 1;
          return (
            <li className="breadcrumbs__item" key={i}>
              {it === 'ellipsis' ? <span className="breadcrumbs__ellipsis" aria-hidden="true">...</span>
                : it.href && !last ? <a className="breadcrumbs__text" href={it.href} onClick={it.onClick}>{it.label}</a>
                : <button type="button" className="breadcrumbs__text" aria-current={last ? 'page' : undefined} onClick={it.onClick}>{it.label}</button>}
              {!last && <Icon className="breadcrumbs__sep" name={'chevron_right'} />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
export type { AnchorHTMLAttributes };
