# EmptyState

Empty State (Figma 7965:5381).

Fonte: [src/components/EmptyState/EmptyState.tsx](../../src/components/EmptyState/EmptyState.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { EmptyState } from '@eduarda.camilo/design-system/empty-state';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/EmptyState.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `title` | Sim | `ReactNode` |  |
| `description` | Não | `ReactNode` |  |
| `icon` | Não | `IconSlot \| undefined` |  |
| `primaryAction` | Não | `EmptyStateAction \| undefined` |  |
| `secondaryAction` | Não | `EmptyStateAction \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
