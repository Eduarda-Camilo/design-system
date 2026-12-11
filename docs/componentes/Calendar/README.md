# Calendar

Calendar (Figma Calendar_responsive 12694:2578): visões Month, Months e Years.

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `value` | Não | `Date \| DateRange \| null \| undefined` |
| `onChange` | Não | `((date: Date) => void) \| ((range: DateRange) => void) \| undefined` |

```tsx
import { useState } from 'react';
import { Calendar } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  const [date, setDate] = useState<Date | null>(null);
  return (<Calendar mode="single" value={date} onChange={setDate} />);
}
```

[Todas as props](../Calendar.md) · [Variantes e estados no Storybook](../../../stories/generated/Calendar.stories.tsx).
