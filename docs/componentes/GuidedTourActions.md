# GuidedTourActions

_Action_Button (Figma 6676:1115): Anterior (subtle) · pontos · Próximo/Concluir (filled), XS.

Fonte: [src/components/GuidedTour/GuidedTour.tsx](../../src/components/GuidedTour/GuidedTour.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { GuidedTourActions } from '@eduarda.camilo/design-system/guided-tour';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/GuidedTourActions.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `step` | Sim | `number` | Passo atual (0-based) e total. |
| `total` | Sim | `number` |  |
| `onPrev` | Não | `(() => void) \| undefined` |  |
| `onNext` | Não | `(() => void) \| undefined` |  |
| `prevLabel` | Não | `ReactNode` |  |
| `nextLabel` | Não | `ReactNode` |  |
| `finishLabel` | Não | `ReactNode` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
