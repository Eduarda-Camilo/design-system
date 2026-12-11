# TableOptions

Menu Options (Figma Options 19485:1460): pad 4, gap 4, r12; itens 34 de altura, pad 8, ícone 18 e texto 12/18.

Fonte: [src/components/Table/Table.tsx](../../src/components/Table/Table.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { TableOptions } from '@eduarda.camilo/design-system/table';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/TableOptions.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `options` | Sim | `TableOption[]` |  |
| `onPick` | Não | `((o: TableOption) => void) \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
