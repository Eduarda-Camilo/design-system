# ThemeToggleButton

Dark-Light (21600:1924): alterna o tema claro/escuro.

Fonte: [src/components/Header/Header.tsx](../../src/components/Header/Header.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { ThemeToggleButton } from '@eduarda.camilo/design-system/header';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/ThemeToggleButton.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `dark` | Não | `boolean \| undefined` |  |
| `onToggle` | Não | `((() => void) & import("react").ToggleEventHandler<HTMLButtonElement>) \| undefined` |  |
| `kind` | Não | `"header" \| "menu" \| "mobile-menu" \| undefined` | Figma: Tipo = Header (40) \| Menu (34) \| header-mob (40). `mobile-menu` = 48 (Menu Mobile). |
| `icon` | Não | `IconSlot \| undefined` | Ícone MUI (18px). |
| `text` | Não | `string \| undefined` | Texto curto no lugar do ícone (ex.: "PT"). Figma: Default-text. |
| `label` | Não | `string \| undefined` | Rótulo acessível e do tooltip (aparece no hover/foco). |
| `selected` | Não | `boolean \| undefined` | Figma: Click. |
| `tooltip` | Não | `boolean \| undefined` | Mostra o tooltip. Padrão true. |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
