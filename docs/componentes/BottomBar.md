# BottomBar

Botton Bar (Figma 991:7131): ações como Action Icon Light XS; no hover/foco viram MD com tooltip.

Fonte: [src/components/BottomBar/BottomBar.tsx](../../src/components/BottomBar/BottomBar.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { BottomBar } from '@eduarda.camilo/design-system/bottom-bar';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/BottomBar.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `items` | Sim | `BottomBarItem[]` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
