# ListSectionItem

List Section Item (Figma 1537:4807).

Fonte: [src/components/ListSectionItem/ListSectionItem.tsx](../../src/components/ListSectionItem/ListSectionItem.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { ListSectionItem } from '@eduarda.camilo/design-system/list-section-item';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/ListSectionItem.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `visualIcon` | Não | `IconSlot \| undefined` | Figma: Visual = Icon (ícone + rótulo) ou Avatar (passe o nó em `avatar`). |
| `visualLabel` | Não | `ReactNode` |  |
| `avatar` | Não | `ReactNode` |  |
| `title` | Sim | `ReactNode` |  |
| `description` | Não | `ReactNode` |  |
| `description2` | Não | `ReactNode` |  |
| `tag` | Não | `ReactNode` | Tag (nó já renderizado). |
| `selected` | Não | `boolean \| undefined` |  |
| `onSelectedChange` | Não | `((selected: boolean) => void) \| undefined` |  |
| `selectLabel` | Não | `string \| undefined` |  |
| `enabled` | Não | `boolean \| undefined` |  |
| `onEnabledChange` | Não | `((enabled: boolean) => void) \| undefined` |  |
| `toggleLabel` | Não | `string \| undefined` |  |
| `onMore` | Não | `(() => void) \| undefined` |  |
| `moreLabel` | Não | `string \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
