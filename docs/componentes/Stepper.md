# Stepper

Stepper: lista de passos; o atual recebe aria-current="step".

Fonte: [src/components/Stepper/Stepper.tsx](../../src/components/Stepper/Stepper.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Stepper } from '@eduarda.camilo/design-system/stepper';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Stepper.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `steps` | Sim | `StepperItem[]` |  |
| `current` | Sim | `number` | Índice do passo atual (0-based). |
| `onStepChange` | Não | `((index: number) => void) \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
