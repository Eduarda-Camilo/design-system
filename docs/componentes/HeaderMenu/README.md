# HeaderMenu



| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `actions` | Sim | `HeaderMenuAction[]` |
| `open` | Não | `boolean \| undefined` |

```tsx
import { HeaderMenu } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<HeaderMenu actions={[{ label: "Minha conta", icon: "person" }]} />);
}
```

[Todas as props](../HeaderMenu.md) · [Variantes e estados no Storybook](../../../stories/generated/HeaderMenu.stories.tsx).
