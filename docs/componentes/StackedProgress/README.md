# StackedProgress

Stacked progress bar: segmentos proporcionais com legenda.

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `segments` | Sim | `Slice[]` |
| `title` | Sim | `ReactNode` |

```tsx
import { StackedProgress } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<StackedProgress segments={[{ label: "Concluído", value: 60 }, { label: "Restante", value: 40 }]} title="Exemplo" />);
}
```

[Todas as props](../StackedProgress.md) · [Variantes e estados no Storybook](../../../stories/generated/StackedProgress.stories.tsx).
