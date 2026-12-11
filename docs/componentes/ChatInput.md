# ChatInput



Fonte: [src/components/Chat/Chat.tsx](../../src/components/Chat/Chat.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { ChatInput } from '@eduarda.camilo/design-system/chat';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/ChatInput.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `mode` | Não | `"desktop" \| "mobile" \| undefined` |  |
| `value` | Não | `string \| undefined` |  |
| `defaultValue` | Não | `string \| undefined` |  |
| `onChange` | Não | `((v: string) => void) \| undefined` |  |
| `onSend` | Não | `((v: string) => void) \| undefined` |  |
| `onRecord` | Não | `(() => void) \| undefined` |  |
| `onAddClick` | Não | `(() => void) \| undefined` |  |
| `above` | Não | `ReactNode` | Slot acima do campo (painéis de emoji/anexo/conversas). |
| `recordingTime` | Não | `string \| undefined` | Gravando áudio: mostra o tempo e "Enviar áudio". |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
