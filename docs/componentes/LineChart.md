# LineChart

Gráfico de linhas (1–3 séries).

Fonte: [src/components/DataViz/DataViz.tsx](../../src/components/DataViz/DataViz.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { LineChart } from '@eduarda.camilo/design-system/data-viz';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/LineChart.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `categories` | Sim | `string[]` | Categorias do eixo X (ex.: meses). |
| `series` | Sim | `(Series & { values: number[]; })[]` | Séries com um valor por categoria. |
| `plotWidth` | Não | `number \| undefined` | Largura do desenho (padrão 1127, como no Figma). |
| `formatY` | Não | `((v: number) => string) \| undefined` |  |
| `title` | Sim | `ReactNode` |  |
| `subtitle` | Não | `ReactNode` |  |
| `narrow` | Não | `boolean \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
