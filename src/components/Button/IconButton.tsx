import { forwardRef, type ButtonHTMLAttributes } from 'react';
import '../../../components/IconButton/IconButton.css';
import { Icon, type IconSlot } from '../../icons/Icon';
import { cx } from '../../utils';

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label' | 'children'> {
  /** Nome acessível (obrigatório: o botão não tem texto). */
  'aria-label': string;
  /** Nome do Material Symbols (snake_case do Figma) ou componente <svg>. */
  icon: IconSlot;
  /** Classe do glifo (cada componente dimensiona o seu). */
  iconClassName?: string;
}

/** Botão só com o glifo, sem fundo nem preenchimento próprio: é como o Figma desenha o X de Modal/Filter/Support/Snackbar/Cropper, o voltar do Section Header,
 *  o "mais" do List Section Item etc. (ícone solto, sem Action Icon). Base única de foco/reset; tamanho e cor vêm da classe de quem usa.
 *  Para botão de ícone com estados do Figma (Filled, Outline, Subtle, Light, IA), use `ActionIcon`. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton({ icon, iconClassName, className, type = 'button', ...rest }, ref) {
  return (
    <button ref={ref} type={type} className={cx('icon-button', className)} {...rest}>
      <Icon className={iconClassName} name={icon} />
    </button>
  );
});
