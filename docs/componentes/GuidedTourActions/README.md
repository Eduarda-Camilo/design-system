# GuidedTourActions

_Action_Button (Figma 6676:1115): Anterior (subtle) · pontos · Próximo/Concluir (filled), XS.

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `step` | Sim | `number` |
| `total` | Sim | `number` |

```tsx
import { GuidedTourActions } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<GuidedTourActions step={1} total={4} />);
}
```

[Todas as props](../GuidedTourActions.md) · [Variantes e estados no Storybook](../../../stories/generated/GuidedTourActions.stories.tsx).
