# Pagination

Paginação (Figma 5223:314).

| Prop | Obrigatória | Tipo |
| --- | --- | --- |
| `page` | Sim | `number` |
| `pageCount` | Sim | `number` |
| `onPageChange` | Sim | `(page: number) => void` |

```tsx
import { useState } from 'react';
import { Pagination } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';

export function Example() {
  const [page, setPage] = useState(1);
  return (<Pagination page={page} pageCount={10} onPageChange={setPage} />);
}
```

[Todas as props](../Pagination.md) · [Variantes e estados no Storybook](../../../stories/generated/Pagination.stories.tsx).
