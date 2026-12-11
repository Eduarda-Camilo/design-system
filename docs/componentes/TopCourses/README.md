# TopCourses

Top Courses Card: ranking (Figma: Ranking = Default | Label only | Describe only).

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `items` | Sim | `{ label: string; description?: string; value: number; }[]` |
| `title` | Sim | `ReactNode` |

```tsx
import { TopCourses } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<TopCourses items={[{ label: "Curso A", value: 60 }]} title="Exemplo" />);
}
```

[Todas as props](../TopCourses.md) · [Variantes e estados no Storybook](../../../stories/generated/TopCourses.stories.tsx).
