# TimePicker

Time Picker (Figma 18753:2716): campo "HH:MM" com popover de horas e minutos.

Fonte: [src/components/TimePicker/TimePicker.tsx](../../src/components/TimePicker/TimePicker.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { TimePicker } from '@eduarda.camilo/design-system/time-picker';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/TimePicker.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `size` | Não | `"lg" \| "md" \| "sm" \| "xs" \| undefined` | Figma: Size. |
| `label` | Não | `ReactNode` |  |
| `required` | Não | `boolean \| undefined` |  |
| `help` | Não | `boolean \| undefined` |  |
| `value` | Não | `string \| undefined` | "HH:MM" (24h). |
| `defaultValue` | Não | `string \| undefined` |  |
| `onChange` | Não | `((value: string) => void) \| undefined` |  |
| `minuteStep` | Não | `number \| undefined` | Passo dos minutos (padrão 5). |
| `error` | Não | `boolean \| undefined` |  |
| `message` | Não | `ReactNode` |  |
| `disabled` | Não | `boolean \| undefined` |  |
| `defaultOpen` | Não | `boolean \| undefined` | Figma: Variant = Opened. |
| `placeholder` | Não | `string \| undefined` |  |
| `id` | Não | `string \| undefined` |  |
| `className` | Não | `string \| undefined` |  |

## Estados e acessibilidade

Combobox/dialog e listas nomeadas. Setas/Home/End movem foco; Enter/Espaço escolhem; Escape devolve foco ao acionador.
