# TooltipBubble

O balão em si (Figma 6034:1213), sem comportamento. Use `Tooltip` para ligar a um elemento.

Fonte: [src/components/Tooltip/Tooltip.tsx](../../src/components/Tooltip/Tooltip.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { TooltipBubble } from '@eduarda.camilo/design-system/tooltip';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/TooltipBubble.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `placement` | Não | `TooltipPlacement \| undefined` | Sem `placement` = variante Default do Figma (sem seta). |
| `children` | Sim | `ReactNode` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
