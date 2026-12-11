# MetricCard

Painel de Métricas (Figma: Variant = Up | Down).

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `title` | Sim | `ReactNode` |
| `value` | Sim | `ReactNode` |

```tsx
import { MetricCard } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<MetricCard title="Exemplo" value={45} />);
}
```

[Todas as props](../MetricCard.md) · [Variantes e estados no Storybook](../../../stories/generated/MetricCard.stories.tsx).
