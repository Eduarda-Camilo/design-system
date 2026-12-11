# AlertBox

Alert Box (Figma 1349:4736). Desktop: Subtle + Filled lado a lado (SM). Mobile: Filled em cima, Subtle embaixo (MD).

Fonte: [src/components/AlertBox/AlertBox.tsx](../../src/components/AlertBox/AlertBox.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { AlertBox } from '@eduarda.camilo/design-system/alert-box';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/AlertBox.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `state` | Não | `AlertBoxState \| undefined` | Figma: State. |
| `device` | Não | `"desktop" \| "mobile" \| undefined` | Figma: Device. |
| `title` | Sim | `ReactNode` |  |
| `description` | Não | `ReactNode` |  |
| `secondaryAction` | Não | `AlertBoxAction \| undefined` | Ação secundária (Subtle) e principal (Filled). |
| `primaryAction` | Não | `AlertBoxAction \| undefined` |  |
| `icon` | Não | `IconSlot \| undefined` | Substitui o ícone do estado. |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
