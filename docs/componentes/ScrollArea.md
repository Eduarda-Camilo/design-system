# ScrollArea

Área rolável com a barra do Figma (6104:5258): 4px, track Overlay 50, thumb Overlay 350.

Fonte: [src/components/ScrollArea/ScrollArea.tsx](../../src/components/ScrollArea/ScrollArea.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { ScrollArea } from '@eduarda.camilo/design-system/scroll-area';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/ScrollArea.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `orientation` | Não | `"vertical" \| "horizontal" \| undefined` | Figma: Scroll Bars Vertical / Horizontal. Sem valor = ambos. |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
