# Button

Button (Figma 5608:389). Os estados Hover/Click/Disable são reais:
`:hover`, `:active` e `disabled` nativos — não há prop de estado.

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `variant` | Não | `ButtonVariant \| undefined` |
| `size` | Não | `ButtonSize \| undefined` |

```tsx
import { Button } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<Button>Conteúdo</Button>);
}
```

[Todas as props](../Button.md) · [Variantes e estados no Storybook](../../../stories/generated/Button.stories.tsx).
