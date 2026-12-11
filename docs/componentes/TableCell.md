# TableCell

Célula (slot): padding 4; recebe texto, ícone, checkbox, tag, avatar, progresso…

Fonte: [src/components/Table/Table.tsx](../../src/components/Table/Table.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { TableCell } from '@eduarda.camilo/design-system/table';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/TableCell.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `width` | Não | `string \| number \| undefined` | Largura fixa (ex.: coluna de checkbox/ícone); sem ela a célula divide o espaço. |
| `align` | Não | `"center" \| "end" \| "start" \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
