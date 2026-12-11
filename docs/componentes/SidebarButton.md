# SidebarButton

Button Sidebar (Figma 21592:599).

Fonte: [src/components/Sidebar/Sidebar.tsx](../../src/components/Sidebar/Sidebar.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { SidebarButton } from '@eduarda.camilo/design-system/sidebar';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/SidebarButton.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `icon` | Não | `IconSlot \| undefined` |  |
| `label` | Sim | `string` |  |
| `selected` | Não | `boolean \| undefined` | Figma: Property 1 = click. |
| `badge` | Não | `number \| undefined` | Figma: Badge = true (número no selo). |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
