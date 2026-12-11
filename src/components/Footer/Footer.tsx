import type { HTMLAttributes, ReactNode } from 'react';
import '../../../components/Footer/Footer.css';
import { cx } from '../../utils';
import { Logo } from '../Logo';

export interface FooterLink { label: ReactNode; href?: string; onClick?: () => void }
export interface FooterProps extends HTMLAttributes<HTMLElement> {
  /** Figma: Property 1 (Default / Mob). */
  device?: 'desktop' | 'mobile';
  links?: FooterLink[];
  copyright?: ReactNode;
  notice?: ReactNode;
}

const DEFAULT_LINKS: FooterLink[] = [{ label: 'Suporte' }, { label: 'Política de privacidade e Termo de identidade' }];

/** Footer (Figma 22048:275). */
export function Footer({ device = 'desktop', links = DEFAULT_LINKS, copyright = '©Copyright 2025. Serviço Nacional de Aprendizagem Industrial - SENAI. Todos os direitos reservados.', notice = 'Serviço educacional em fase de testes.', className, ...rest }: FooterProps) {
  return (
    <footer className={cx('footer', device === 'mobile' && 'footer--mobile', className)} {...rest}>
      <nav className="footer__links" aria-label="Links do rodapé">
        {links.map((l, i) => l.href
          ? <a key={i} className="footer__link" href={l.href} onClick={l.onClick}>{l.label}</a>
          : <button key={i} type="button" className="footer__link" onClick={l.onClick}>{l.label}</button>)}
      </nav>
      <div className="footer__bottom">
        <p className="footer__text">{copyright}</p>
        <p className="footer__text">{notice}</p>
        <Logo size="lg" />
      </div>
    </footer>
  );
}
