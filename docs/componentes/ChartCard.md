# ChartCard

Cartão base dos gráficos (Figma: Data Viz, 1228×400 ou 301×400).

Fonte: [src/components/DataViz/DataViz.tsx](../../src/components/DataViz/DataViz.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { ChartCard } from '@eduarda.camilo/design-system/data-viz';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/ChartCard.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `title` | Sim | `ReactNode` |  |
| `subtitle` | Não | `ReactNode` |  |
| `legend` | Não | `Series[] \| undefined` | Séries exibidas na legenda ao lado do subtítulo. |
| `narrow` | Não | `boolean \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
