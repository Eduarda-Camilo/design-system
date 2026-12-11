# TimePicker

Time Picker (Figma 18753:2716): campo "HH:MM" com popover de horas e minutos.

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `size` | Não | `"lg" \| "md" \| "sm" \| "xs" \| undefined` |
| `value` | Não | `string \| undefined` |
| `defaultValue` | Não | `string \| undefined` |
| `onChange` | Não | `((value: string) => void) \| undefined` |
| `disabled` | Não | `boolean \| undefined` |

```tsx
import { TimePicker } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<TimePicker  label="Exemplo" />);
}
```

[Todas as props](../TimePicker.md) · [Variantes e estados no Storybook](../../../stories/generated/TimePicker.stories.tsx).
