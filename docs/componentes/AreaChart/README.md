# AreaChart

Gráfico de área (2–3 séries).

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `categories` | Sim | `string[]` |
| `series` | Sim | `(Series & { values: number[]; })[]` |
| `title` | Sim | `ReactNode` |

```tsx
import { AreaChart } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<AreaChart categories={["Jan", "Fev", "Mar"]} series={[{ name: "Série A", values: [20, 40, 60] }]} title="Exemplo" />);
}
```

[Todas as props](../AreaChart.md) · [Variantes e estados no Storybook](../../../stories/generated/AreaChart.stories.tsx).
