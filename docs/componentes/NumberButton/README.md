# NumberButton

Number Button (Figma 14662:31020): − valor +. Controlado (`value`/`onChange`) ou não.

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `size` | Não | `"lg" \| "md" \| "sm" \| "xs" \| undefined` |
| `value` | Não | `number \| undefined` |
| `defaultValue` | Não | `number \| undefined` |
| `onChange` | Não | `((value: number) => void) \| undefined` |
| `disabled` | Não | `boolean \| undefined` |

```tsx
import { NumberButton } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<NumberButton />);
}
```

[Todas as props](../NumberButton.md) · [Variantes e estados no Storybook](../../../stories/generated/NumberButton.stories.tsx).
