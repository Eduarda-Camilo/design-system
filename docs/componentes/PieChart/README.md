# PieChart

Gráfico de pizza: `pie` (com preenchimento), `donut` (sem preenchimento, com anel) ou `half` (meia pizza).

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `data` | Sim | `Slice[]` |
| `variant` | Não | `"pie" \| "donut" \| "half" \| undefined` |
| `title` | Sim | `ReactNode` |

```tsx
import { PieChart } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<PieChart data={[{ label: "Grupo A", value: 60 }, { label: "Grupo B", value: 40 }]} title="Exemplo" />);
}
```

[Todas as props](../PieChart.md) · [Variantes e estados no Storybook](../../../stories/generated/PieChart.stories.tsx).
