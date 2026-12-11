# DatePicker

Date Picker (Figma 18852:1211): campo dd/mm/aaaa com máscara + Calendar em popover.

Fonte: [src/components/DatePicker/DatePicker.tsx](../../src/components/DatePicker/DatePicker.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { DatePicker } from '@eduarda.camilo/design-system/date-picker';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/DatePicker.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `size` | Não | `"lg" \| "md" \| "sm" \| "xs" \| undefined` | Figma: Size. |
| `label` | Não | `ReactNode` |  |
| `required` | Não | `boolean \| undefined` |  |
| `help` | Não | `boolean \| undefined` |  |
| `value` | Não | `Date \| null \| undefined` |  |
| `defaultValue` | Não | `Date \| null \| undefined` |  |
| `onChange` | Não | `((date: Date \| null) => void) \| undefined` |  |
| `placeholder` | Não | `string \| undefined` |  |
| `disabled` | Não | `boolean \| undefined` |  |
| `error` | Não | `boolean \| undefined` |  |
| `message` | Não | `ReactNode` |  |
| `defaultOpen` | Não | `boolean \| undefined` | Abre o calendário na primeira renderização (útil em demos/testes). |
| `id` | Não | `string \| undefined` |  |
| `className` | Não | `string \| undefined` |  |

## Estados e acessibilidade

Combobox/dialog vinculados; Alt+seta para baixo abre e foca o calendário, Escape ou seleção devolvem foco. Digitação manual preservada.
