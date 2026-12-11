# GuidedTourModal

Tour – Modal Central (Figma 6669:8900).

Fonte: [src/components/GuidedTour/GuidedTour.tsx](../../src/components/GuidedTour/GuidedTour.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { GuidedTourModal } from '@eduarda.camilo/design-system/guided-tour';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/GuidedTourModal.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `title` | Sim | `ReactNode` |  |
| `children` | Não | `ReactNode` |  |
| `image` | Não | `string \| undefined` |  |
| `imageAlt` | Não | `string \| undefined` |  |
| `step` | Não | `number \| undefined` |  |
| `total` | Não | `number \| undefined` |  |
| `onPrev` | Não | `(() => void) \| undefined` |  |
| `onNext` | Não | `(() => void) \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
