# Snackbar

Snackbar / Toast (Figma 6029:1429). Danger e Warning usam role=alert; os demais, status.

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `size` | Não | `"desktop" \| "mobile" \| undefined` |
| `title` | Sim | `ReactNode` |
| `onClose` | Não | `(() => void) \| undefined` |

```tsx
import { Snackbar } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<Snackbar title="Exemplo" />);
}
```

[Todas as props](../Snackbar.md) · [Variantes e estados no Storybook](../../../stories/generated/Snackbar.stories.tsx).
