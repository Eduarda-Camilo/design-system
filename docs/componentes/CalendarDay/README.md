# CalendarDay

Célula de agenda 144×144 (Figma calendar-day 12694:2522).

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `day` | Sim | `string \| number` |
| `disabled` | Não | `boolean \| undefined` |

```tsx
import { CalendarDay } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  
  return (<CalendarDay day={15} />);
}
```

[Todas as props](../CalendarDay.md) · [Variantes e estados no Storybook](../../../stories/generated/CalendarDay.stories.tsx).
