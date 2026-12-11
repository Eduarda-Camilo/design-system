import { Icon, type IconSlot } from '../../icons/Icon';
import type { HTMLAttributes, ReactNode } from 'react';
import '../../../components/Stepper/Stepper.css';
import { cx } from '../../utils';

export interface StepProps extends Omit<HTMLAttributes<HTMLButtonElement>, 'children'> {
  icon?: IconSlot;
  children: ReactNode;
  /** Figma: Variants = Selected. */
  selected?: boolean;
}
/** Step (Figma 12694:10091). */
export function Step({ icon = 'add', children, selected, className, ...rest }: StepProps) {
  return (
    <button type="button" className={cx('step', className)} aria-current={selected ? 'step' : undefined} {...rest}>
      <Icon className="step__icon" name={icon} />
      <span>{children}</span>
    </button>
  );
}

export interface StepperItem { id: string; label: ReactNode; icon?: IconSlot }
export interface StepperProps extends Omit<HTMLAttributes<HTMLOListElement>, 'onChange'> {
  steps: StepperItem[];
  /** Índice do passo atual (0-based). */
  current: number;
  onStepChange?: (index: number) => void;
}
/** Stepper: lista de passos; o atual recebe aria-current="step". */
export function Stepper({ steps, current, onStepChange, className, ...rest }: StepperProps) {
  return (
    <ol className={cx('stepper', className)} aria-label="Etapas" {...rest}>
      {steps.map((s, i) => <li key={s.id}><Step icon={s.icon} selected={i === current} onClick={() => onStepChange?.(i)}>{s.label}</Step></li>)}
    </ol>
  );
}
