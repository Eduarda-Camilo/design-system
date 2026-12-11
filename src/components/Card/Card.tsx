import { Icon, type IconSlot } from '../../icons/Icon';
import type { HTMLAttributes, ReactNode } from 'react';
import '../../../components/Card/Card.css';
import { cx } from '../../utils';
import { Button } from '../Button';
import { CircularProgress } from '../CircularProgress';

export interface CardInfo { icon?: IconSlot; text: ReactNode }
export interface CardAction { label: ReactNode; /** Ícone à esquerda do rótulo (Figma: Position Icon=Left). */ icon?: IconSlot; onClick?: () => void }

export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Esquerda do cabeçalho (ex.: `<AreaIcon />`). */
  header?: ReactNode;
  /** Direita do cabeçalho (ex.: Tag). */
  headerEnd?: ReactNode;
  image?: string;
  imageAlt?: string;
  title?: ReactNode;
  subtitle?: ReactNode;
  /** 0–100: mostra o progresso circular de 56px à direita do título. */
  progress?: number;
  description?: ReactNode;
  infos?: CardInfo[];
  /** Tags (nós já renderizados, ex.: `<Tag>`). */
  tags?: ReactNode[];
  primaryAction?: CardAction;
  secondaryAction?: CardAction;
  /** Força a aparência de hover (sombra). */
  hovered?: boolean;
}

/** Card de curso (Figma 7731:291). Tudo opcional: monte só o que precisar. */
export function Card({ header, headerEnd, image, imageAlt = '', title, subtitle, progress, description, infos, tags, primaryAction, secondaryAction, hovered, className, ...rest }: CardProps) {
  return (
    <article className={cx('card', hovered && 'card--hover', className)} {...rest}>
      <div className="card__body">
        {(header || image || title) && (
          <div className="card__top">
            {(header || headerEnd) && <div className="card__header"><div className="card__header-main">{header}</div>{headerEnd}</div>}
            {image && <img className="card__image" src={image} alt={imageAlt} />}
            {(title || progress !== undefined) && (
              <div className="card__meta">
                <div className="card__heading">
                  {title && <h3 className="card__title">{title}</h3>}
                  {subtitle && <p className="card__subtitle">{subtitle}</p>}
                </div>
                {progress !== undefined && <CircularProgress value={progress} size={56} aria-label="Progresso" />}
              </div>
            )}
          </div>
        )}
        {description && <p className="card__description">{description}</p>}
        {!!infos?.length && (
          <div className="card__infos">
            {infos.map((it, i) => (
              <div className="card__info" key={i}>
                <Icon className="card__info-icon" name={it.icon ?? 'add'} />
                <span>{it.text}</span>
              </div>
            ))}
          </div>
        )}
        {!!tags?.length && <div className="card__tags">{tags}</div>}
      </div>
      {(primaryAction || secondaryAction) && (
        <div className="card__actions">
          {secondaryAction && <Button variant="subtle" size="xs" {...(secondaryAction.icon ? { iconPosition: 'left' as const, icon: secondaryAction.icon } : {})} onClick={secondaryAction.onClick}>{secondaryAction.label}</Button>}
          {primaryAction && <Button variant="filled" size="xs" {...(primaryAction.icon ? { iconPosition: 'left' as const, icon: primaryAction.icon } : {})} onClick={primaryAction.onClick}>{primaryAction.label}</Button>}
        </div>
      )}
    </article>
  );
}

export interface CardIconProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma: Property 1 (Gradient 1, Gradient 2, Primary). */
  tone?: 'gradient-1' | 'gradient-2' | 'primary';
  icon?: IconSlot;
}
/** Icone Card Sample (Figma 22461:13755). */
export function CardIcon({ tone = 'gradient-1', icon = 'add', className, ...rest }: CardIconProps) {
  return <Icon name={icon} className={cx('card-icon', tone !== 'primary' && `card-icon--${tone}`, className)} {...rest} />;
}

export interface CardSampleProps extends HTMLAttributes<HTMLDivElement> {
  device?: 'desktop' | 'mobile';
  tone?: CardIconProps['tone'];
  icon?: IconSlot;
  /** Força a aparência de hover (sombra). */
  hovered?: boolean;
  children?: ReactNode;
}
/** Card Sample (Figma 22461:13726). */
export function CardSample({ device = 'desktop', tone = 'gradient-1', icon, hovered, children, className, ...rest }: CardSampleProps) {
  return (
    <div className={cx('card-sample', `card-sample--${device}`, hovered && 'card-sample--hover', className)} {...rest}>
      <CardIcon tone={tone} icon={icon} />
      <p className="card-sample__text">{children}</p>
    </div>
  );
}
