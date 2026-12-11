# TableOptions

Menu Options (Figma Options 19485:1460): pad 4, gap 4, r12; itens 34 de altura, pad 8, ícone 18 e texto 12/18.

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `options` | Sim | `TableOption[]` |

```tsx
import { TableOptions } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<TableOptions options={[{ label: "Editar" }, { label: "Excluir" }]} />);
}
```

[Todas as props](../TableOptions.md) · [Variantes e estados no Storybook](../../../stories/generated/TableOptions.stories.tsx).
