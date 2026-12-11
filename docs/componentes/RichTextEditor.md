# RichTextEditor

Rich Text Editor (Figma 18536:24047): barra (desfazer/refazer | estilo | fonte | tamanho | S I U código link cor fundo caixa | imagem | alinhamento) + área editável (contentEditable).

Fonte: [src/components/RichTextEditor/RichTextEditor.tsx](../../src/components/RichTextEditor/RichTextEditor.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { RichTextEditor } from '@eduarda.camilo/design-system/rich-text-editor';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/RichTextEditor.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `defaultValue` | Não | `string \| undefined` | HTML inicial. |
| `onChange` | Não | `((html: string) => void) \| undefined` |  |
| `placeholder` | Não | `string \| undefined` |  |
| `label` | Não | `string \| undefined` | Rótulo acessível da área editável. |
| `height` | Não | `string \| number \| undefined` |  |

## Estados e acessibilidade

Área contentEditable e toolbar com botões nomeados; menus e foco precisam de revisão manual.
