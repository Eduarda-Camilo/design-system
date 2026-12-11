# ChatConversations



| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `items` | Sim | `ChatConversation[]` |

```tsx
import { ChatConversations } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<ChatConversations items={[{ id: "a", text: "Conversa", date: "Hoje" }]} />);
}
```

[Todas as props](../ChatConversations.md) · [Variantes e estados no Storybook](../../../stories/generated/ChatConversations.stories.tsx).
