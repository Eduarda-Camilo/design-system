# CardSample

Card Sample (Figma 22461:13726).

Fonte: [src/components/Card/Card.tsx](../../src/components/Card/Card.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { CardSample } from '@eduarda.camilo/design-system/card';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/CardSample.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `device` | Não | `"desktop" \| "mobile" \| undefined` |  |
| `tone` | Não | `"primary" \| "gradient-1" \| "gradient-2" \| undefined` |  |
| `icon` | Não | `IconSlot \| undefined` |  |
| `hovered` | Não | `boolean \| undefined` | Força a aparência de hover (sombra). |
| `children` | Não | `ReactNode` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
