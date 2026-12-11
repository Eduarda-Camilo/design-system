# ChatBubble



Fonte: [src/components/Chat/Chat.tsx](../../src/components/Chat/Chat.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { ChatBubble } from '@eduarda.camilo/design-system/chat';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/ChatBubble.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `variant` | Não | `ChatBubbleVariant \| undefined` | Figma: Variant (Referência = `default` com `tags`; "+ Menu" = `menu`). |
| `device` | Não | `"desktop" \| "mobile" \| undefined` |  |
| `children` | Não | `ReactNode` |  |
| `sources` | Não | `ReactNode` | "2 Fontes revisadas" (linha com seta). |
| `sourcesOpen` | Não | `boolean \| undefined` |  |
| `onSourcesToggle` | Não | `(() => void) \| undefined` |  |
| `tags` | Não | `ReactNode[] \| undefined` | Figma: Referência — chips de referência (ex.: futuro.digital). |
| `menu` | Não | `boolean \| undefined` | Figma: "+ Menu" — mostra os botões de ação abaixo do balão. |
| `onAction` | Não | `((a: ChatActionName) => void) \| undefined` |  |
| `fileName` | Não | `string \| undefined` | File / Audio. |
| `fileType` | Não | `string \| undefined` |  |
| `duration` | Não | `string \| undefined` |  |
| `progress` | Não | `number \| undefined` | Audio: 0–1 (barras já reproduzidas). |
| `onPlay` | Não | `(() => void) \| undefined` |  |
| `static` | Não | `boolean \| undefined` | Sem animação (testes/visual). |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
