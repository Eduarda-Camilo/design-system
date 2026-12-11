# ChatImageBubble



Fonte: [src/components/Chat/Chat.tsx](../../src/components/Chat/Chat.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { ChatImageBubble } from '@eduarda.camilo/design-system/chat';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/ChatImageBubble.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `src` | Não | `string \| undefined` |  |
| `alt` | Não | `string \| undefined` |  |
| `title` | Sim | `ReactNode` |  |
| `description` | Não | `ReactNode` |  |
| `linkLabel` | Não | `ReactNode` |  |
| `href` | Não | `string \| undefined` |  |
| `menu` | Não | `boolean \| undefined` |  |
| `onAction` | Não | `((a: ChatActionName) => void) \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
