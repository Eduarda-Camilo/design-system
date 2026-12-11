# BottomBar

Botton Bar (Figma 991:7131): ações como Action Icon Light XS; no hover/foco viram MD com tooltip.

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `items` | Sim | `BottomBarItem[]` |

```tsx
import { BottomBar } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<BottomBar items={[{ label: "Início" }]} />);
}
```

[Todas as props](../BottomBar.md) · [Variantes e estados no Storybook](../../../stories/generated/BottomBar.stories.tsx).
