# Theme

Escopa os tokens de cor em um subtree via data-theme (use no <html> para o app inteiro).

Fonte: [src/theme/ThemeProvider.tsx](../../src/theme/ThemeProvider.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Theme } from '@eduarda.camilo/design-system/theme';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Theme.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `mode` | Não | `"light" \| "dark" \| undefined` | Tema dos tokens: Light (padrão) ou Dark. |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
