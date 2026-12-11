# HolographicGradients

Holographic Gradients (Figma 843:11521, protótipo 6191:509): fundo Neutral 50 com 6 manchas desfocadas (3 Secondary Overlay e 3 Primary Overlay)
em 4 cenas (Home Gradient 1–4) que se alternam em dissolve de 1,5s no laço do protótipo. O conteúdo (`children`), como o Footer, fica por cima.

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `size` | Não | `"desktop" \| "notebook" \| "tablet" \| "mobile" \| "mobile-360" \| undefined` |

```tsx
import { HolographicGradients } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<HolographicGradients />);
}
```

[Todas as props](../HolographicGradients.md) · [Variantes e estados no Storybook](../../../stories/generated/HolographicGradients.stories.tsx).
