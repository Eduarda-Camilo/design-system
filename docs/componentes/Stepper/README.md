# Stepper

Stepper: lista de passos; o atual recebe aria-current="step".

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `steps` | Sim | `StepperItem[]` |
| `current` | Sim | `number` |

```tsx
import { Stepper } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<Stepper steps={[{ id: "a", label: "Etapa A" }]} current={0} />);
}
```

[Todas as props](../Stepper.md) · [Variantes e estados no Storybook](../../../stories/generated/Stepper.stories.tsx).
