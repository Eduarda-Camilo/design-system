# Modal

Modal (Figma 21573:151). Com `overlay`, fecha com Escape e clique no fundo, e devolve o foco ao fechar.

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `title` | Sim | `ReactNode` |
| `onClose` | Não | `(() => void) \| undefined` |

```tsx
import { Modal } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<Modal title="Exemplo">Conteúdo de exemplo</Modal>);
}
```

[Todas as props](../Modal.md) · [Variantes e estados no Storybook](../../../stories/generated/Modal.stories.tsx).
