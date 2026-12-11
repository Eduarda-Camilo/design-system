# Slider

Slider (Figma "Slider" 12694:9703, usado no Cropper): trilha 8px r100, preenchimento Primary 600 e thumb no fim do preenchimento (8px; 14px em hover/foco/arraste).

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `value` | Não | `number \| undefined` |
| `defaultValue` | Não | `number \| undefined` |
| `disabled` | Não | `boolean \| undefined` |
| `onChange` | Não | `((value: number) => void) \| undefined` |

```tsx
import { Slider } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<Slider  aria-label="Quantidade" defaultValue={50} />);
}
```

[Todas as props](../Slider.md) · [Variantes e estados no Storybook](../../../stories/generated/Slider.stories.tsx).
