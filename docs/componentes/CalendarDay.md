# CalendarDay

Célula de agenda 144×144 (Figma calendar-day 12694:2522).

Fonte: [src/components/Calendar/Calendar.tsx](../../src/components/Calendar/Calendar.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { CalendarDay } from '@eduarda.camilo/design-system/calendar';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/CalendarDay.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `day` | Sim | `string \| number` |  |
| `events` | Não | `CalendarEvent[] \| undefined` |  |
| `active` | Não | `boolean \| undefined` | Figma: Variants=Active. |
| `disabled` | Não | `boolean \| undefined` | Figma: Variants=disable. |
| `onSelect` | Não | `(() => void) \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
