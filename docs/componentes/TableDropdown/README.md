# TableDropdown

Célula Dropdown (Figma Variante=Dropdown 19485:621): Action Icon more_vert que abre o menu Options.

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `options` | Sim | `TableOption[]` |
| `open` | Não | `boolean \| undefined` |

```tsx
import { TableDropdown } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<TableDropdown options={[{ label: "Editar" }, { label: "Excluir" }]} />);
}
```

[Todas as props](../TableDropdown.md) · [Variantes e estados no Storybook](../../../stories/generated/TableDropdown.stories.tsx).
