# Sidebar

Sidebar (Figma 21592:856): botão de menu + grupo de ações; com `apps`, o menu abre a lista de apps.

Fonte: [src/components/Sidebar/Sidebar.tsx](../../src/components/Sidebar/Sidebar.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Sidebar } from '@eduarda.camilo/design-system/sidebar';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Sidebar.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `items` | Sim | `SidebarItem[]` |  |
| `selectedId` | Não | `string \| undefined` |  |
| `onSelect` | Não | `((id: string) => void) \| undefined` |  |
| `apps` | Não | `SidebarApp[] \| undefined` | Figma: Variant2 — lista de apps ao lado (aberta pelo botão de menu). |
| `appsOpen` | Não | `boolean \| undefined` |  |
| `onAppsOpenChange` | Não | `((open: boolean) => void) \| undefined` |  |
| `menuLabel` | Não | `string \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
