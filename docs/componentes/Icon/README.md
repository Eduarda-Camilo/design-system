# Icon

Material Symbols Rounded, weight 300, Fill 0, Grade 0, opsz automático. A fonte é carregada do pacote local.

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `name` | Sim | `IconSlot` |
| `size` | Não | `number \| undefined` |

```tsx
import { Icon } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<div style={{ display: 'flex' }}><Icon name="settings" size={24} /></div>);
}
```

[Todas as props](../Icon.md) · [Variantes e estados no Storybook](../../../stories/generated/Icon.stories.tsx).

O exemplo usa um slot flex. O dimensionamento inline isolado permanece como limitação de layout registrada em docs/pendencias.md.
