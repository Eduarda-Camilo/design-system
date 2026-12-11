# IconButton

Botão só com o glifo, sem fundo nem preenchimento próprio: é como o Figma desenha o X de Modal/Filter/Support/Snackbar/Cropper, o voltar do Section Header,
o "mais" do List Section Item etc. (ícone solto, sem Action Icon). Base única de foco/reset; tamanho e cor vêm da classe de quem usa.
Para botão de ícone com estados do Figma (Filled, Outline, Subtle, Light, IA), use `ActionIcon`.

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `aria-label` | Sim | `string` |
| `icon` | Sim | `IconSlot` |

```tsx
import { IconButton } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<IconButton aria-label="Exemplo" icon="add" />);
}
```

[Todas as props](../IconButton.md) · [Variantes e estados no Storybook](../../../stories/generated/IconButton.stories.tsx).
