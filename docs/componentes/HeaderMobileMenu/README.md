# HeaderMobileMenu



| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `items` | Sim | `HeaderMobileMenuItem[]` |
| `open` | Não | `boolean \| undefined` |

```tsx
import { HeaderMobileMenu } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<HeaderMobileMenu items={[{ id: "a", label: "Início" }]} />);
}
```

[Todas as props](../HeaderMobileMenu.md) · [Variantes e estados no Storybook](../../../stories/generated/HeaderMobileMenu.stories.tsx).
