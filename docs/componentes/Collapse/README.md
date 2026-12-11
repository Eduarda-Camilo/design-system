# Collapse

Collapse / Accordion (Figma 12694:9202). Estados Default e Opened.

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `title` | Sim | `ReactNode` |
| `open` | Não | `boolean \| undefined` |

```tsx
import { Collapse } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<Collapse title="Exemplo">Conteúdo de exemplo</Collapse>);
}
```

[Todas as props](../Collapse.md) · [Variantes e estados no Storybook](../../../stories/generated/Collapse.stories.tsx).
