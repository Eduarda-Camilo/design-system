# Step

Step (Figma 12694:10091).

Fonte: [src/components/Stepper/Stepper.tsx](../../src/components/Stepper/Stepper.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Step } from '@eduarda.camilo/design-system/stepper';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Step.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `icon` | Não | `IconSlot \| undefined` |  |
| `children` | Sim | `ReactNode` |  |
| `selected` | Não | `boolean \| undefined` | Figma: Variants = Selected. |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
