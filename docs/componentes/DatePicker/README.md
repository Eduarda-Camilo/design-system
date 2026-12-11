# DatePicker

Date Picker (Figma 18852:1211): campo dd/mm/aaaa com máscara + Calendar em popover.

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `size` | Não | `"lg" \| "md" \| "sm" \| "xs" \| undefined` |
| `value` | Não | `Date \| null \| undefined` |
| `defaultValue` | Não | `Date \| null \| undefined` |
| `onChange` | Não | `((date: Date \| null) => void) \| undefined` |
| `disabled` | Não | `boolean \| undefined` |

```tsx
import { DatePicker } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<DatePicker  label="Exemplo" />);
}
```

[Todas as props](../DatePicker.md) · [Variantes e estados no Storybook](../../../stories/generated/DatePicker.stories.tsx).
