# Select

Select (Figma 1124:1007): combobox com lista (setas, Home/End, Enter/Espaço, Escape, digitação).

Fonte: [src/components/Select/Select.tsx](../../src/components/Select/Select.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Select } from '@eduarda.camilo/design-system/select';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Select.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `size` | Não | `"lg" \| "md" \| "sm" \| "xs" \| undefined` | Figma: Size. |
| `label` | Não | `ReactNode` |  |
| `required` | Não | `boolean \| undefined` |  |
| `help` | Não | `boolean \| undefined` |  |
| `options` | Sim | `SelectOption[]` |  |
| `value` | Não | `string \| undefined` |  |
| `defaultValue` | Não | `string \| undefined` |  |
| `onChange` | Não | `((value: string) => void) \| undefined` |  |
| `placeholder` | Não | `string \| undefined` |  |
| `error` | Não | `boolean \| undefined` |  |
| `message` | Não | `ReactNode` |  |
| `disabled` | Não | `boolean \| undefined` |  |
| `defaultOpen` | Não | `boolean \| undefined` | Abre ao montar (útil em documentação e testes). |
| `id` | Não | `string \| undefined` |  |
| `className` | Não | `string \| undefined` |  |

## Estados e acessibilidade

Combobox/listbox nomeados pelo rótulo; setas, Home/End e busca ignoram opções desabilitadas. Enter/Espaço escolhem; Escape fecha.
