# Tabs

Tabs (Figma 12694:10195): tablist com setas/Home/End; a aba ativa recebe aria-selected.

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `tabs` | Sim | `TabItem[]` |
| `value` | Não | `string \| undefined` |
| `defaultValue` | Não | `string \| undefined` |
| `onChange` | Não | `((id: string) => void) \| undefined` |

```tsx
import { Tabs } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<Tabs tabs={[{ id: "a", label: "Opção A" }, { id: "b", label: "Opção B" }]} />);
}
```

[Todas as props](../Tabs.md) · [Variantes e estados no Storybook](../../../stories/generated/Tabs.stories.tsx).
