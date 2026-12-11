# TableRow

Linha (Figma Linha 23481:2117): hover e selected-hover vêm do CSS.

Fonte: [src/components/Table/Table.tsx](../../src/components/Table/Table.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { TableRow } from '@eduarda.camilo/design-system/table';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/TableRow.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `variant` | Não | `"default" \| "secondary" \| undefined` | Figma: State = Default \| Secondary (zebra). |
| `selected` | Não | `boolean \| undefined` | Figma: State = Selected. |
| `onSelect` | Não | `(() => void) \| undefined` | Linha clicável: ganha foco por teclado e `onClick`. |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
