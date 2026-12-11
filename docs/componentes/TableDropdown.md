# TableDropdown

Célula Dropdown (Figma Variante=Dropdown 19485:621): Action Icon more_vert que abre o menu Options.

Fonte: [src/components/Table/Table.tsx](../../src/components/Table/Table.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { TableDropdown } from '@eduarda.camilo/design-system/table';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/TableDropdown.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `options` | Sim | `TableOption[]` |  |
| `aria-label` | Não | `string \| undefined` |  |
| `open` | Não | `boolean \| undefined` |  |
| `defaultOpen` | Não | `boolean \| undefined` |  |
| `onOpenChange` | Não | `((open: boolean) => void) \| undefined` |  |
| `className` | Não | `string \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
