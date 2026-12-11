# Sidebar

Sidebar (Figma 21592:856): botão de menu + grupo de ações; com `apps`, o menu abre a lista de apps.

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `items` | Sim | `SidebarItem[]` |

```tsx
import { Sidebar } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<Sidebar items={[{ id: "a", label: "Início" }]} />);
}
```

[Todas as props](../Sidebar.md) · [Variantes e estados no Storybook](../../../stories/generated/Sidebar.stories.tsx).
