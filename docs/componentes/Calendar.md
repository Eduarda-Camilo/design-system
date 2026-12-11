# Calendar

Calendar (Figma Calendar_responsive 12694:2578): visões Month, Months e Years.

Fonte: [src/components/Calendar/Calendar.tsx](../../src/components/Calendar/Calendar.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Calendar } from '@eduarda.camilo/design-system/calendar';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Calendar.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `mode` | Não | `"single" \| "range" \| undefined` | Seleção de período: 1º clique escolhe o início, o 2º o fim. |
| `value` | Não | `Date \| DateRange \| null \| undefined` | Dia selecionado. Controlado: `{ start, end }`. Sem `value` o componente guarda o período internamente. |
| `onChange` | Não | `((date: Date) => void) \| ((range: DateRange) => void) \| undefined` |  |
| `defaultMonth` | Não | `Date \| undefined` | Mês exibido na primeira renderização (padrão: mês de `value` ou hoje). |
| `defaultView` | Não | `CalendarView \| undefined` | Visão inicial (Figma: Month, Months, Years). |
| `getMarkers` | Não | `((date: Date) => CalendarMarker[] \| undefined) \| undefined` | Marcadores (bolinhas 4px) por dia. |
| `isDateDisabled` | Não | `((date: Date) => boolean) \| undefined` |  |

## Estados e acessibilidade

Setas movem o foco entre dias/semanas, Home/End vão às bordas da semana e o foco cruza meses; Enter/Espaço selecionam.
