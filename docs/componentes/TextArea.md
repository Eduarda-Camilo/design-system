# TextArea

Text Area (Figma 6110:467). Estados Default/Active/Typing vêm do foco e do conteúdo; Error e Disable por props.

Fonte: [src/components/TextArea/TextArea.tsx](../../src/components/TextArea/TextArea.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { TextArea } from '@eduarda.camilo/design-system/text-area';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/TextArea.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `label` | Não | `ReactNode` |  |
| `required` | Não | `boolean \| undefined` |  |
| `help` | Não | `boolean \| undefined` |  |
| `error` | Não | `boolean \| undefined` |  |
| `message` | Não | `ReactNode` | Mensagem de erro (estado Error) — substitui o contador. |
| `showCounter` | Não | `boolean \| undefined` | Mostra "Você pode usar até N caracteres." abaixo (usa `maxLength`). |
| `rowClassName` | Não | `string \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
