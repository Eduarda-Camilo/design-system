import { Icon, type IconSlot } from '../../icons/Icon';
import type { HTMLAttributes } from 'react';
import '../../../components/AreaIcon/AreaIcon.css';
import { cx } from '../../utils';
import { Avatar } from '../Avatar';

/** Áreas do Figma (Type=…): nome oficial, ícone (Material Symbols Rounded 300, nome do nó no Figma) e cor do eixo (Icon/Áreas/Eixo N/900). */
export const AREAS = {
  comercial: { label: 'COMERCIAL', icon: 'finance_mode', eixo: '3' },
  gerencial: { label: 'GERENCIAL', icon: 'diversity_2', eixo: '3' },
  'infraestrutura-informacao-comunicacao': { label: 'INFRAESTRUTURA DE INFORMAÇÃO E COMUNICAÇÃO', icon: 'desktop_cloud', eixo: '4' },
  quimica: { label: 'QUÍMICA', icon: 'experiment', eixo: '8' },
  'eletronica-automacao': { label: 'ELETRÔNICA E AUTOMAÇÃO', icon: 'precision_manufacturing', eixo: '01' },
  metalmecanica: { label: 'METALMECÂNICA', icon: 'construction', eixo: '01' },
  'operacao-transporte': { label: 'OPERAÇÃO DE TRANSPORTE', icon: 'multiple_airports', eixo: '5' },
  'protecao-reabilitacao-ecossistemas': { label: 'PROTEÇÃO E REABILITAÇÃO DE ECOSISTEMAS', icon: 'energy_program_time_used', eixo: '2' },
  'comunicacao-midiatica': { label: 'COMUNICAÇÃO MIDIÁTICA', icon: 'speech_to_text', eixo: '7' },
  'desenvolvimento-sistemas': { label: 'DESENVOLVIMENTO DE SISTEMAS', icon: 'terminal', eixo: '4' },
  'saude-bem-estar': { label: 'GESTÃO E PROMOÇÃO DE SAÚDE E BEM-ESTAR', icon: 'ecg_heart', eixo: '01' },
  seguranca: { label: 'SEGURANÇA', icon: 'shield_lock', eixo: '4' },
  'manutencao-operacao': { label: 'MANUTENÇÃO E OPERAÇÃO', icon: 'psychology', eixo: '01' },
  'mineracao-extracao': { label: 'MINERAÇÃO E EXTRAÇÃO', icon: 'diamond', eixo: '9' },
  /** Figma não amarra token de cor nesta variante: usa o ícone neutro. */
  'operacoes-financeiras': { label: 'OPERAÇÕES FINANCEIRAS', icon: 'contactless', eixo: null },
  'textil-vestuario': { label: 'TÊXTIL E VESTUÁRIO', icon: 'checkroom', eixo: '8' },
  'construcao-obras': { label: 'CONTRUÇÃO E OBRAS', icon: 'apartment', eixo: '5' },
  design: { label: 'DESIGN', icon: 'brand_family', eixo: '7' },
  'gestao-seguranca': { label: 'GESTÃO E SEGURANÇA', icon: 'encrypted', eixo: '10' },
  manufatura: { label: 'MANUFATURA', icon: 'conveyor_belt', eixo: '8' },
  materiais: { label: 'MATERIAIS', icon: 'deployed_code', eixo: '8' },
  'sistemas-energia': { label: 'SISTEMAS DE ENERGIA', icon: 'solar_power', eixo: '01' },
  'producao-alimenticia': { label: 'PRODUÇÃO ALIMENTÍCIA', icon: 'grocery', eixo: '6' },
} as const;

export type AreaKey = keyof typeof AREAS;
export type AreaIconSize = 'md' | 'sm';

export interface AreaIconProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Figma: Type = área. Também `icon`/`icon-subtle` (genérico, cor primária) e `avatar`. */
  area?: AreaKey | 'icon' | 'icon-subtle' | 'avatar';
  /** Figma: Size (Medium 48 / Small 40). */
  size?: AreaIconSize;
  /** Substitui o ícone (slot). */
  icon?: IconSlot;
  /** Para `area="avatar"`. */
  initials?: string;
  src?: string;
  alt?: string;
}

/** Area Icons+Avatar (Figma 15508:957). */
export function AreaIcon({ area = 'icon', size = 'md', icon, initials, src, alt, className, ...rest }: AreaIconProps) {
  if (area === 'avatar') {
    return (
      <span className={cx('area-icon', `area-icon--${size}`, 'area-icon--avatar', className)} style={{ padding: 0 }} {...rest}>
        <Avatar size={size} initials={initials} src={src} alt={alt} />
      </span>
    );
  }
  const def = area === 'icon' || area === 'icon-subtle' ? null : AREAS[area];
  const glyph = icon ?? def?.icon ?? 'add';
  const eixoClass = def?.eixo ? `area-icon--eixo-${def.eixo}` : undefined;
  return (
    <span role={def || rest['aria-label'] ? 'img' : undefined} aria-label={def?.label} className={cx('area-icon', `area-icon--${size}`, area === 'icon' && 'area-icon--icon', area === 'icon-subtle' && 'area-icon--icon-subtle', eixoClass, className)} {...rest}>
      <Icon className="area-icon__glyph" name={glyph} />
    </span>
  );
}
