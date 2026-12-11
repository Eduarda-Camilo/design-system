# SliderDots

Slider Dots (Figma 24811:18473): indicador de página de carrossel.

Fonte: [src/components/SliderDots/SliderDots.tsx](../../src/components/SliderDots/SliderDots.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { SliderDots } from '@eduarda.camilo/design-system/slider-dots';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/SliderDots.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `count` | Não | `number \| undefined` | Figma: 3, 4 ou 5 dots (aceita qualquer número ≥ 1). |
| `index` | Não | `number \| undefined` | Índice ativo (0-based). |
| `onChange` | Não | `((index: number) => void) \| undefined` |  |
| `label` | Não | `((i: number, count: number) => string) \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
