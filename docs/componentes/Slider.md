# Slider

Slider (Figma "Slider" 12694:9703, usado no Cropper): trilha 8px r100, preenchimento Primary 600 e thumb no fim do preenchimento (8px; 14px em hover/foco/arraste).

Fonte: [src/components/Slider/Slider.tsx](../../src/components/Slider/Slider.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Slider } from '@eduarda.camilo/design-system/slider';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Slider.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `value` | Não | `number \| undefined` |  |
| `defaultValue` | Não | `number \| undefined` |  |
| `min` | Não | `number \| undefined` |  |
| `max` | Não | `number \| undefined` |  |
| `step` | Não | `number \| undefined` |  |
| `disabled` | Não | `boolean \| undefined` |  |
| `onChange` | Não | `((value: number) => void) \| undefined` |  |
| `aria-valuetext` | Não | `string \| undefined` | Texto lido pelo leitor de tela no lugar do número (ex.: "150%"). |
| `aria-label` | Não | `string \| undefined` | Defines a string value that labels the current element. |
| `aria-labelledby` | Não | `string \| undefined` | Identifies the element (or elements) that labels the current element. |

## Estados e acessibilidade

Slider com aria-valuemin/max/now; setas, PageUp/PageDown e Home/End. Informe aria-label ou aria-labelledby.
