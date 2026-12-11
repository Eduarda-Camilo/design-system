# Card

Card de curso (Figma 7731:291). Tudo opcional: monte só o que precisar.

Fonte: [src/components/Card/Card.tsx](../../src/components/Card/Card.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Card } from '@eduarda.camilo/design-system/card';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Card.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `header` | Não | `ReactNode` | Esquerda do cabeçalho (ex.: `<AreaIcon />`). |
| `headerEnd` | Não | `ReactNode` | Direita do cabeçalho (ex.: Tag). |
| `image` | Não | `string \| undefined` |  |
| `imageAlt` | Não | `string \| undefined` |  |
| `title` | Não | `ReactNode` |  |
| `subtitle` | Não | `ReactNode` |  |
| `progress` | Não | `number \| undefined` | 0–100: mostra o progresso circular de 56px à direita do título. |
| `description` | Não | `ReactNode` |  |
| `infos` | Não | `CardInfo[] \| undefined` |  |
| `tags` | Não | `ReactNode[] \| undefined` | Tags (nós já renderizados, ex.: `<Tag>`). |
| `primaryAction` | Não | `CardAction \| undefined` |  |
| `secondaryAction` | Não | `CardAction \| undefined` |  |
| `hovered` | Não | `boolean \| undefined` | Força a aparência de hover (sombra). |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
