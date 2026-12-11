# NumberButton

Number Button (Figma 14662:31020): − valor +. Controlado (`value`/`onChange`) ou não.

Fonte: [src/components/NumberButton/NumberButton.tsx](../../src/components/NumberButton/NumberButton.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { NumberButton } from '@eduarda.camilo/design-system/number-button';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/NumberButton.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `size` | Não | `"lg" \| "md" \| "sm" \| "xs" \| undefined` | Figma: Tamanho. |
| `value` | Não | `number \| undefined` |  |
| `defaultValue` | Não | `number \| undefined` |  |
| `min` | Não | `number \| undefined` |  |
| `max` | Não | `number \| undefined` |  |
| `step` | Não | `number \| undefined` |  |
| `onChange` | Não | `((value: number) => void) \| undefined` |  |
| `disabled` | Não | `boolean \| undefined` |  |
| `decrementLabel` | Não | `string \| undefined` | Rótulos acessíveis dos botões. |
| `incrementLabel` | Não | `string \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
