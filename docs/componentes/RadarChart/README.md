# RadarChart

Gráfico radar (um polígono por série).

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `axes` | Sim | `string[]` |
| `series` | Sim | `{ name: string; values: number[]; color?: string; }[]` |
| `title` | Sim | `ReactNode` |

```tsx
import { RadarChart } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<RadarChart axes={["Ensino", "Pesquisa", "Extensão"]} series={[{ name: "Série A", values: [20, 40, 60] }]} title="Exemplo" />);
}
```

[Todas as props](../RadarChart.md) · [Variantes e estados no Storybook](../../../stories/generated/RadarChart.stories.tsx).
