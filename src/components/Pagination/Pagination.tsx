import { useState, type FormEvent, type HTMLAttributes } from 'react';
import '../../../components/Pagination/Pagination.css';
import { cx } from '../../utils';
import { IconButton } from '../Button';

export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  /** Páginas vizinhas de cada lado da atual (padrão 1). */
  siblingCount?: number;
  /** Páginas sempre visíveis no início e no fim (padrão 1). */
  boundaryCount?: number;
  /** Mostra "Ir para página [__] ›". */
  goTo?: boolean;
}

type Item = number | 'ellipsis-start' | 'ellipsis-end';

/**
 * Janela simétrica no estilo do MUI: `boundaryCount` páginas nas pontas, `siblingCount` vizinhas de cada lado da atual,
 * reticências nas lacunas e sempre o mesmo número de itens (ex.: `1 … 4 [5] 6 … 10`; na página 1: `1 2 3 4 5 … 10`).
 */
export function pageItems(page: number, count: number, sibling: number, boundary = 1): Item[] {
  const range = (a: number, b: number) => Array.from({ length: Math.max(b - a + 1, 0) }, (_, i) => a + i);
  const startPages = range(1, Math.min(boundary, count));
  const endPages = range(Math.max(count - boundary + 1, boundary + 1), count);
  const sStart = Math.max(Math.min(page - sibling, count - boundary - sibling * 2 - 1), boundary + 2);
  const sEnd = Math.min(Math.max(page + sibling, boundary + sibling * 2 + 2), endPages.length > 0 ? endPages[0] - 2 : count - 1);
  return [
    ...startPages,
    ...(sStart > boundary + 2 ? ['ellipsis-start' as const] : boundary + 1 < count - boundary ? [boundary + 1] : []),
    ...range(sStart, sEnd),
    ...(sEnd < count - boundary - 1 ? ['ellipsis-end' as const] : count - boundary > boundary ? [count - boundary] : []),
    ...endPages,
  ];
}

/** Paginação (Figma 5223:314). */
export function Pagination({ page, pageCount, onPageChange, siblingCount = 1, boundaryCount = 1, goTo = true, className, ...rest }: PaginationProps) {
  const [draft, setDraft] = useState('');
  const go = (p: number) => onPageChange(Math.min(pageCount, Math.max(1, p)));
  const submit = (e: FormEvent) => { e.preventDefault(); const n = parseInt(draft, 10); if (!Number.isNaN(n)) { go(n); setDraft(''); } };
  return (
    <nav aria-label="Paginação" className={cx('pagination', className)} {...rest}>
      <div className="pagination__pages">
        <IconButton className="pagination__arrow" aria-label="Página anterior" disabled={page <= 1} onClick={() => go(page - 1)} iconClassName="pagination__arrow-icon" icon={'keyboard_arrow_left'} />
        {pageItems(page, pageCount, siblingCount, boundaryCount).map((it) =>
          typeof it === 'number' ? (
            <button key={it} type="button" className={cx('pagination__item', it === page && 'pagination__item--current')}
              aria-current={it === page ? 'page' : undefined} aria-label={`Página ${it}`} onClick={() => go(it)}>{it}</button>
          ) : (
            <span key={it} className="pagination__item pagination__item--ellipsis" aria-hidden="true">...</span>
          ))}
        <IconButton className="pagination__arrow" aria-label="Próxima página" disabled={page >= pageCount} onClick={() => go(page + 1)} iconClassName="pagination__arrow-icon" icon={'keyboard_arrow_right'} />
      </div>
      {goTo && (
        <form className="pagination__goto" onSubmit={submit}>
          <label htmlFor="pagination-goto">Ir para página</label>
          <input id="pagination-goto" className="pagination__input" inputMode="numeric" value={draft} onChange={(e) => setDraft(e.target.value.replace(/\D/g, ''))} />
          <IconButton type="submit" className="pagination__arrow" aria-label="Ir" iconClassName="pagination__arrow-icon" icon={'keyboard_arrow_right'} />
        </form>
      )}
    </nav>
  );
}
