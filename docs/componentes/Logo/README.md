# Logo

Logo SENAI. Letras em `--Brand-Text` e o acento em `--Brand-Accent` (tokens do tema).
Desenho único (Large) escalado para os 3 tamanhos do Figma com preserveAspectRatio="none".

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `size` | Não | `LogoSize \| undefined` |

```tsx
import { Logo } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<Logo />);
}
```

[Todas as props](../Logo.md) · [Variantes e estados no Storybook](../../../stories/generated/Logo.stories.tsx).
