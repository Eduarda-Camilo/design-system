# Cropper

Cropper (Figma 12694:9703): arraste a imagem e use o zoom (−/+ ou controle) para enquadrar no círculo.

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `title` | Sim | `ReactNode` |
| `value` | Não | `CropperValue \| undefined` |
| `defaultValue` | Não | `CropperValue \| undefined` |
| `onChange` | Não | `((v: CropperValue) => void) \| undefined` |
| `onClose` | Não | `(() => void) \| undefined` |

```tsx
import { Cropper } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<Cropper title="Exemplo" />);
}
```

[Todas as props](../Cropper.md) · [Variantes e estados no Storybook](../../../stories/generated/Cropper.stories.tsx).
