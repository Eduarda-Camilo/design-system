# FeedbackAlert

Feedback Alert (Figma 24190:165). Erros e avisos usam role=alert; os demais, status.

Fonte: [src/components/FeedbackAlert/FeedbackAlert.tsx](../../src/components/FeedbackAlert/FeedbackAlert.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { FeedbackAlert } from '@eduarda.camilo/design-system/feedback-alert';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/FeedbackAlert.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `type` | Não | `FeedbackAlertType \| undefined` |  |
| `title` | Sim | `ReactNode` |  |
| `description` | Não | `ReactNode` |  |
| `icon` | Não | `IconSlot \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
