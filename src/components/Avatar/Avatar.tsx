import { Icon } from '../../icons/Icon';
import { forwardRef, type HTMLAttributes } from 'react';
import '../../../components/Button/Button.css';
import '../../../components/Avatar/Avatar.css';
import { cx } from '../../utils';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface RemoveButtonProps extends HTMLAttributes<HTMLButtonElement> {
  'aria-label'?: string;
}

/** Helper "Button remove" (Figma 7642:4096). */
export const RemoveButton = forwardRef<HTMLButtonElement, RemoveButtonProps>(function RemoveButton(
  { className, 'aria-label': ariaLabel = 'Remover', ...rest },
  ref,
) {
  return (
    <button ref={ref} type="button" className={cx('btn-remove', className)} aria-label={ariaLabel} {...rest}>
      <span className="btn-icon btn-icon--light btn-icon--xxs">
        <Icon className="btn-icon__glyph btn-icon__glyph--remove" name={'remove'} />
      </span>
    </button>
  );
});

export interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Size (XS 32, SM 40, MD 48, LG 70, XL 100). Padrão `md`. */
  size?: AvatarSize;
  /** Iniciais (Type = Text). Ignorado se houver `src`. */
  initials?: string;
  /** URL da imagem (Type = Image). */
  src?: string;
  alt?: string;
  /** Figma: State = Selected (anel). */
  selected?: boolean;
  /** Figma: State = Notification (anel em gradiente IA). */
  notification?: boolean;
  /** Mostra o botão remover (… + Remove) e chama o callback ao clicar. */
  onRemove?: () => void;
  removeLabel?: string;
  /** Avatar da NAI: a inicial usa Neo Sans Pro (único uso da fonte no Figma, junto do contador do Chat). */
  nai?: boolean;
}

/** Avatar (Figma 17423:1580). */
export const Avatar = forwardRef<HTMLDivElement, AvatarProps>(function Avatar(
  { size = 'md', initials, src, alt = '', selected, notification, onRemove, removeLabel = 'Remover avatar', nai, className, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cx('avatar', `avatar--${size}`, selected && 'avatar--selected', notification && 'avatar--notification', nai && 'avatar--nai', className)}
      {...rest}
    >
      {src ? <img className="avatar__image" src={src} alt={alt} /> : <span className="avatar__text">{initials}</span>}
      {onRemove && <RemoveButton className="avatar__remove" aria-label={removeLabel} onClick={onRemove} />}
    </div>
  );
});

export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Avatares excedentes ("+N"). */
  extra?: number;
  size?: 'xs' | 'sm' | 'md';
}

/** Lista de avatares empilhados. Passe os <Avatar> na ordem inversa de empilhamento (o CSS usa row-reverse). */
export function AvatarGroup({ extra, size = 'md', className, children, ...rest }: AvatarGroupProps) {
  return (
    <div className={cx('avatar-group', className)} {...rest}>
      {extra ? <span className={cx('avatar-group__count', `avatar-group__count--${size}`)}>+{extra}</span> : null}
      {children}
    </div>
  );
}
