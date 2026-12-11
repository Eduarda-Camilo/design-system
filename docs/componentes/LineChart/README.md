# LineChart

Gráfico de linhas (1–3 séries).

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `categories` | Sim | `string[]` |
| `series` | Sim | `(Series & { values: number[]; })[]` |
| `title` | Sim | `ReactNode` |

```tsx
import { LineChart } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<LineChart categories={["Jan", "Fev", "Mar"]} series={[{ name: "Série A", values: [20, 40, 60] }]} title="Exemplo" />);
}
```

[Todas as props](../LineChart.md) · [Variantes e estados no Storybook](../../../stories/generated/LineChart.stories.tsx).
