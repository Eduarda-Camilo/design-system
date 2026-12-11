# TooltipBubble

O balão em si (Figma 6034:1213), sem comportamento. Use `Tooltip` para ligar a um elemento.

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `children` | Sim | `ReactNode` |

```tsx
import { TooltipBubble } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<TooltipBubble>Conteúdo</TooltipBubble>);
}
```

[Todas as props](../TooltipBubble.md) · [Variantes e estados no Storybook](../../../stories/generated/TooltipBubble.stories.tsx).
