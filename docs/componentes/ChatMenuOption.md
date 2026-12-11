# ChatMenuOption



Fonte: [src/components/Chat/Chat.tsx](../../src/components/Chat/Chat.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { ChatMenuOption } from '@eduarda.camilo/design-system/chat';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/ChatMenuOption.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `option` | Não | `ChatOption \| undefined` | Figma: Option. |
| `mode` | Não | `"desktop" \| "mobile" \| undefined` | Figma: Mode. |
| `selected` | Não | `boolean \| undefined` | Figma: State = click. |
| `icon` | Não | `IconSlot \| undefined` | Substitui o ícone (ex.: microfone/enviar). |
| `label` | Não | `string \| undefined` |  |
| `disabled` | Não | `boolean \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
