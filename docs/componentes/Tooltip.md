# Tooltip

Tooltip com comportamento: hover e foco abrem, Escape fecha.

Fonte: [src/components/Tooltip/Tooltip.tsx](../../src/components/Tooltip/Tooltip.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Tooltip } from '@eduarda.camilo/design-system/tooltip';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Tooltip.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `content` | Sim | `ReactNode` | Texto (ou nó) do balão. |
| `placement` | Não | `TooltipPlacement \| undefined` |  |
| `open` | Não | `boolean \| undefined` | Controle externo. Sem ele, abre com hover/foco e fecha com mouse-out/blur/Escape. |
| `children` | Sim | `ReactElement<Record<string, unknown>, string \| import("react").JSXElementConstructor<any>>` | Elemento alvo (um único elemento focável recebe `aria-describedby`). |
| `className` | Não | `string \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
