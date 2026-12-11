# BarChart

Gráfico de barras (Figma: 1–4 séries; `negative` para valores negativos).

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `categories` | Sim | `string[]` |
| `series` | Sim | `(Series & { values: number[]; })[]` |
| `title` | Sim | `ReactNode` |

```tsx
import { BarChart } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<BarChart categories={["Jan", "Fev", "Mar"]} series={[{ name: "Série A", values: [20, 40, 60] }]} title="Exemplo" />);
}
```

[Todas as props](../BarChart.md) · [Variantes e estados no Storybook](../../../stories/generated/BarChart.stories.tsx).
