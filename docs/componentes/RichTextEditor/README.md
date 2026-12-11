# RichTextEditor

Rich Text Editor (Figma 18536:24047): barra (desfazer/refazer | estilo | fonte | tamanho | S I U código link cor fundo caixa | imagem | alinhamento) + área editável (contentEditable).

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `defaultValue` | Não | `string \| undefined` |
| `onChange` | Não | `((html: string) => void) \| undefined` |

```tsx
import { RichTextEditor } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<RichTextEditor />);
}
```

[Todas as props](../RichTextEditor.md) · [Variantes e estados no Storybook](../../../stories/generated/RichTextEditor.stories.tsx).
