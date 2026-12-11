# Radio

Radio button (Figma 1477:377, "Radio buttons"). Use o mesmo `name` para agrupar.

Fonte: [src/components/Checkbox/Radio.tsx](../../src/components/Checkbox/Radio.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Radio } from '@eduarda.camilo/design-system/checkbox';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Radio.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `label` | Não | `ReactNode` |  |
| `boxSide` | Não | `"left" \| "right" \| undefined` |  |
| `rowClassName` | Não | `string \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
