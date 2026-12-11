# TableContainer

Table Container (Figma 19004:24037): casca da célula.

Fonte: [src/components/Table/Table.tsx](../../src/components/Table/Table.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { TableContainer } from '@eduarda.camilo/design-system/table';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/TableContainer.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `background` | Não | `boolean \| undefined` | Figma: Cell = Off + Background. |
| `caption` | Não | `ReactNode` | Figma: Cell = On (título do switch acima do conteúdo). |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
