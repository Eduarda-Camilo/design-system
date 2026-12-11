# ChatOptions

Figma: .Chat Options — emoji, anexo e conversas (112×40 / 160×56).

Fonte: [src/components/Chat/Chat.tsx](../../src/components/Chat/Chat.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { ChatOptions } from '@eduarda.camilo/design-system/chat';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/ChatOptions.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `mode` | Não | `"desktop" \| "mobile" \| undefined` |  |
| `active` | Não | `"emoji" \| "anexo" \| "conversas" \| null \| undefined` |  |
| `onSelect` | Não | `((o: Exclude<ChatOption, "default">) => void) \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
