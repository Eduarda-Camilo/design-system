# Segmented

Segmented (Figma 6027:843): grupo de botões exclusivos (radiogroup, setas navegam).

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `options` | Sim | `SegmentedOption[]` |
| `value` | Não | `string \| undefined` |
| `defaultValue` | Não | `string \| undefined` |
| `onChange` | Não | `((value: string) => void) \| undefined` |

```tsx
import { Segmented } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<Segmented options={[{ value: "a", label: "Opção A" }, { value: "b", label: "Opção B" }]} />);
}
```

[Todas as props](../Segmented.md) · [Variantes e estados no Storybook](../../../stories/generated/Segmented.stories.tsx).
