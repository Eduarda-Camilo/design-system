# Select

Select (Figma 1124:1007): combobox com lista (setas, Home/End, Enter/Espaço, Escape, digitação).

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `size` | Não | `"lg" \| "md" \| "sm" \| "xs" \| undefined` |
| `options` | Sim | `SelectOption[]` |
| `value` | Não | `string \| undefined` |
| `defaultValue` | Não | `string \| undefined` |
| `onChange` | Não | `((value: string) => void) \| undefined` |
| `disabled` | Não | `boolean \| undefined` |

```tsx
import { Select } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<Select options={[{ value: "a", label: "Opção A" }, { value: "b", label: "Opção B" }]} label="Exemplo" />);
}
```

[Todas as props](../Select.md) · [Variantes e estados no Storybook](../../../stories/generated/Select.stories.tsx).
