# SectionHeader

Section Header (Figma 24591:12975).

Fonte: [src/components/SectionHeader/SectionHeader.tsx](../../src/components/SectionHeader/SectionHeader.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { SectionHeader } from '@eduarda.camilo/design-system/section-header';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/SectionHeader.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `title` | Sim | `ReactNode` |  |
| `description` | Não | `ReactNode` |  |
| `device` | Não | `"desktop" \| "mobile" \| undefined` | Figma: Property 1 = Default \| mobile. |
| `onBack` | Não | `(() => void) \| undefined` | Mostra a seta de voltar. |
| `backLabel` | Não | `string \| undefined` |  |
| `search` | Não | `boolean \| undefined` | Campo de pesquisa (controlável). |
| `searchPlaceholder` | Não | `string \| undefined` |  |
| `searchValue` | Não | `string \| undefined` |  |
| `onSearchChange` | Não | `((value: string) => void) \| undefined` |  |
| `onFilter` | Não | `(() => void) \| undefined` | Botão de filtro. |
| `filterLabel` | Não | `string \| undefined` |  |
| `children` | Não | `ReactNode` | Slot à direita (Figma: Slot box). |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
