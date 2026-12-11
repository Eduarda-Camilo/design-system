# ProgressBar

Progress Bar (Figma 18641:699). `role="progressbar"` com aria-valuenow.

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `value` | Sim | `number` |

```tsx
import { ProgressBar } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<ProgressBar value={45} />);
}
```

[Todas as props](../ProgressBar.md) · [Variantes e estados no Storybook](../../../stories/generated/ProgressBar.stories.tsx).
