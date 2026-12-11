import type { CSSProperties, HTMLAttributes } from 'react';
import '../../../components/HolographicGradients/HolographicGradients.css';
import { cx } from '../../utils';

export interface HolographicGradientsProps extends HTMLAttributes<HTMLDivElement> {
  /** Sem animação: fica na primeira cena (também é o que acontece com prefers-reduced-motion). */
  static?: boolean;
  /** Duração em segundos de um ciclo completo das 4 cenas. Padrão 9,2 (protótipo do Figma: 0,8s parada + 1,5s de dissolve por cena). */
  duration?: number;
  /** Tamanho do quadro do Figma em que as manchas foram desenhadas (a composição muda): `desktop` 1920×1080, `notebook` 1440×1024, `tablet` 1280×800, `mobile` 375×812, `mobile-360` 360×640. Tudo escala com a largura. */
  size?: 'desktop' | 'notebook' | 'tablet' | 'mobile' | 'mobile-360';
  /** Desfoque das manchas em px no desenho do quadro (Figma: layer blur 500 = CSS 250 no Desktop; 359,6 no Notebook/Tablet; 210,3 no Mobile). Padrão: o do Figma para o tamanho. Escala com a largura. */
  blur?: number;
  /** `default`: Overlay 300 (componente do Figma); `soft`: Overlay 100 (instância da Capa 6220:377). */
  intensity?: 'default' | 'soft';
}

/** Holographic Gradients (Figma 843:11521, protótipo 6191:509): fundo Neutral 50 com 6 manchas desfocadas (3 Secondary Overlay e 3 Primary Overlay)
 *  em 4 cenas (Home Gradient 1–4) que se alternam em dissolve de 1,5s no laço do protótipo. O conteúdo (`children`), como o Footer, fica por cima. */
export function HolographicGradients({ static: isStatic, duration = 9.2, size = 'desktop', blur, intensity = 'default', className, style, children, ...rest }: HolographicGradientsProps) {
  const vars = { '--holo-duration': `${duration}s`, ...(blur !== undefined && { '--holo-blur': String(blur) }), ...style } as CSSProperties;
  return (
    <div className={cx('holo', size !== 'desktop' && `holo--${size}`, isStatic && 'holo--static', intensity === 'soft' && 'holo--soft', className)} style={vars} {...rest}>
      {[1, 2, 3, 4].map((s) => (
        <div key={s} className={`holo__scene holo__scene--${s}`} aria-hidden="true">
          {[1, 2, 3, 4, 5, 6].map((n) => <span key={n} className={`holo__blob holo__blob--${n}`} />)}
        </div>
      ))}
      <div className="holo__content">{children}</div>
    </div>
  );
}
