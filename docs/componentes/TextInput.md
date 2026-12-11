# TextInput

Text Input (Figma 1124:707). Focus/Typing são estados reais do navegador.

Fonte: [src/components/TextInput/TextInput.tsx](../../src/components/TextInput/TextInput.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { TextInput } from '@eduarda.camilo/design-system/text-input';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/TextInput.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `size` | Não | `"lg" \| "md" \| "sm" \| "xs" \| undefined` | Figma: Size. |
| `label` | Não | `ReactNode` |  |
| `required` | Não | `boolean \| undefined` |  |
| `help` | Não | `boolean \| undefined` |  |
| `icon` | Não | `ElementType \| undefined` | Ícone opcional no fim do campo. |
| `error` | Não | `boolean \| undefined` |  |
| `success` | Não | `boolean \| undefined` | Figma: State = Sucess. |
| `message` | Não | `ReactNode` |  |
| `rowClassName` | Não | `string \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
