# Breadcrumbs

Breadcrumbs (Figma 94:7170). O último item é a página atual (aria-current=page).

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `items` | Sim | `BreadcrumbItem[]` |
| `size` | Não | `"md" \| "sm" \| undefined` |

```tsx
import { Breadcrumbs } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<Breadcrumbs items={[{ label: "Início" }]} />);
}
```

[Todas as props](../Breadcrumbs.md) · [Variantes e estados no Storybook](../../../stories/generated/Breadcrumbs.stories.tsx).
