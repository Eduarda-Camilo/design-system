# RadialBarChart

Gráfico de barras radiais (anéis concêntricos).

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `data` | Sim | `Slice[]` |
| `title` | Sim | `ReactNode` |

```tsx
import { RadialBarChart } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<RadialBarChart data={[{ label: "Grupo A", value: 60 }, { label: "Grupo B", value: 40 }]} title="Exemplo" />);
}
```

[Todas as props](../RadialBarChart.md) · [Variantes e estados no Storybook](../../../stories/generated/RadialBarChart.stories.tsx).
