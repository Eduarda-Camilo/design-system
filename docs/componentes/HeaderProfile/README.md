# HeaderProfile



| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `profiles` | Sim | `HeaderProfileOption[]` |
| `value` | Sim | `string` |
| `open` | Não | `boolean \| undefined` |

```tsx
import { HeaderProfile } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<HeaderProfile profiles={[{ id: "a", label: "Perfil A" }]} value="a" />);
}
```

[Todas as props](../HeaderProfile.md) · [Variantes e estados no Storybook](../../../stories/generated/HeaderProfile.stories.tsx).
