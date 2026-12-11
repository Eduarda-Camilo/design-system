# CircularProgress

Progresso circular (Figma 8806:208).

Fonte: [src/components/CircularProgress/CircularProgress.tsx](../../src/components/CircularProgress/CircularProgress.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { CircularProgress } from '@eduarda.camilo/design-system/circular-progress';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/CircularProgress.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `value` | Sim | `number` | 0–100. |
| `size` | Não | `number \| undefined` | Diâmetro em px. Figma: 48, 56 (padrão) e 66. |
| `showValue` | Não | `boolean \| undefined` | Mostra o "NN%" no centro (Figma: sim). |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
