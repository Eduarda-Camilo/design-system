# HeaderMobileMenu



Fonte: [src/components/Header/Header.tsx](../../src/components/Header/Header.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { HeaderMobileMenu } from '@eduarda.camilo/design-system/header';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/HeaderMobileMenu.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `items` | Sim | `HeaderMobileMenuItem[]` |  |
| `tools` | Não | `HeaderMenuAction[] \| undefined` |  |
| `collapsible` | Não | `boolean \| undefined` | DECISÃO PROVISÓRIA (o Figma não mostra o botão de abrir/fechar): com `collapsible` aparece um botão de ícone (menu/close) que mostra e esconde o painel. |
| `open` | Não | `boolean \| undefined` |  |
| `defaultOpen` | Não | `boolean \| undefined` |  |
| `onOpenChange` | Não | `((open: boolean) => void) \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
