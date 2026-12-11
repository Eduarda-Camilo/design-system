# Breadcrumbs

Breadcrumbs (Figma 94:7170). O último item é a página atual (aria-current=page).

Fonte: [src/components/Breadcrumbs/Breadcrumbs.tsx](../../src/components/Breadcrumbs/Breadcrumbs.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Breadcrumbs } from '@eduarda.camilo/design-system/breadcrumbs';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Breadcrumbs.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `items` | Sim | `BreadcrumbItem[]` |  |
| `size` | Não | `"md" \| "sm" \| undefined` | md = 12/18 (Figma 94:7170); sm = 10/14 (Figma 25022:464). |
| `maxItems` | Não | `number \| undefined` | Acima deste número de itens, o miolo vira "…" (Figma mostra: início, início, …, atual). |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
