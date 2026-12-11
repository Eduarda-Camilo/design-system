# Tooltip

Tooltip com comportamento: hover e foco abrem, Escape fecha.

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `content` | Sim | `ReactNode` |
| `open` | Não | `boolean \| undefined` |
| `children` | Sim | `ReactElement<Record<string, unknown>, string \| import("react").JSXElementConstructor<any>>` |

```tsx
import { Tooltip } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<Tooltip content="Detalhes"><button type="button">Ajuda</button></Tooltip>);
}
```

[Todas as props](../Tooltip.md) · [Variantes e estados no Storybook](../../../stories/generated/Tooltip.stories.tsx).
