# Filter

Filter (Figma 24451:2598): painel com opções, "Filtrar" (Filled XS) e "Limpar Filtro" (Subtle XS).

Fonte: [src/components/Filter/Filter.tsx](../../src/components/Filter/Filter.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Filter } from '@eduarda.camilo/design-system/filter';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Filter.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `title` | Não | `ReactNode` |  |
| `children` | Não | `ReactNode` | Opções do filtro (slot, gap 8). |
| `onClose` | Não | `(() => void) \| undefined` |  |
| `onApply` | Não | `(() => void) \| undefined` |  |
| `onClear` | Não | `(() => void) \| undefined` |  |
| `applyLabel` | Não | `ReactNode` |  |
| `clearLabel` | Não | `ReactNode` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
