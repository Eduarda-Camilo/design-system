# OutlineItem

Outline Item (Figma 24199:926): item de sumário com estados Default/Hover/Click e ações.

Fonte: [src/components/OutlineItem/OutlineItem.tsx](../../src/components/OutlineItem/OutlineItem.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { OutlineItem } from '@eduarda.camilo/design-system/outline-item';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/OutlineItem.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `level` | Não | `1 \| 2 \| 3 \| undefined` | Figma: Nível 01–03. |
| `index` | Não | `ReactNode` | Numeração ("1.", "1.1."…). |
| `children` | Sim | `ReactNode` |  |
| `selected` | Não | `boolean \| undefined` | Figma: Click (selecionado → mostra ações). |
| `onSelectItem` | Não | `(() => void) \| undefined` |  |
| `actions` | Não | `OutlineAction[] \| undefined` | Ações visíveis quando selecionado (padrão: nível 1 = move/add-sub/down/delete; demais = move/add-sub/down/up/delete). |
| `onAction` | Não | `((action: OutlineAction) => void) \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
