# Pagination

Paginação (Figma 5223:314).

Fonte: [src/components/Pagination/Pagination.tsx](../../src/components/Pagination/Pagination.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Pagination } from '@eduarda.camilo/design-system/pagination';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Pagination.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `page` | Sim | `number` |  |
| `pageCount` | Sim | `number` |  |
| `onPageChange` | Sim | `(page: number) => void` |  |
| `siblingCount` | Não | `number \| undefined` | Páginas vizinhas de cada lado da atual (padrão 1). |
| `boundaryCount` | Não | `number \| undefined` | Páginas sempre visíveis no início e no fim (padrão 1). |
| `goTo` | Não | `boolean \| undefined` | Mostra "Ir para página [__] ›". |

## Estados e acessibilidade

Nav nomeada, página atual por aria-current; botões nativos e formulário de destino.
