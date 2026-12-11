# ChatLoad

Figma: .Load_Nai (13×6, três pontos; `frame` fixa o quadro 1–3, sem `frame` anima).

Fonte: [src/components/Chat/Chat.tsx](../../src/components/Chat/Chat.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { ChatLoad } from '@eduarda.camilo/design-system/chat';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/ChatLoad.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `frame` | Não | `1 \| 2 \| 3 \| undefined` |  |
| `className` | Não | `string \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
