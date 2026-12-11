# Toggle

Toggle / Switch (Figma 6034:960). `<input type="checkbox" role="switch">` nativo: use `checked`/`onChange`
(controlado) ou `defaultChecked`; sem texto visível, passe `aria-label`.

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `size` | Não | `"lg" \| "xs" \| undefined` |

```tsx
import { Toggle } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<Toggle  aria-label="Exemplo" />);
}
```

[Todas as props](../Toggle.md) · [Variantes e estados no Storybook](../../../stories/generated/Toggle.stories.tsx).
