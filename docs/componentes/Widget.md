# Widget

Widget (Figma 6129:10715 / 6129:10773): cartão de painel com tamanhos fixos; o conteúdo vai em `children`.

Fonte: [src/components/Widget/Widget.tsx](../../src/components/Widget/Widget.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Widget } from '@eduarda.camilo/design-system/widget';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Widget.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `size` | Não | `WidgetSize \| undefined` | Figma: Size (Extra Small … Extra Large). No mobile, "Small" tem 336×75 (use `xs`). |
| `viewport` | Não | `WidgetViewport \| undefined` | Figma: Property (1920×1080, 1440×1024) ou mobile. |
| `padding` | Não | `"tight" \| "loose" \| undefined` | Figma: guias Tight (8) / Loose (16). |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
