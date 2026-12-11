# ActionIcon

Action Icon (Figma 5608:827): botão só com ícone. Estados reais via CSS.

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `aria-label` | Sim | `string` |
| `variant` | Não | `ButtonVariant \| undefined` |
| `size` | Não | `ButtonSize \| undefined` |

```tsx
import { ActionIcon } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<ActionIcon aria-label="Exemplo" />);
}
```

[Todas as props](../ActionIcon.md) · [Variantes e estados no Storybook](../../../stories/generated/ActionIcon.stories.tsx).
