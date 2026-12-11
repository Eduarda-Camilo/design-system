# FieldLabel

Rótulo dos campos (Figma "Label": texto + * obrigatório + ícone help).

Fonte: [src/components/Field/Field.tsx](../../src/components/Field/Field.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { FieldLabel } from '@eduarda.camilo/design-system/field';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/FieldLabel.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `htmlFor` | Não | `string \| undefined` |  |
| `children` | Sim | `ReactNode` |  |
| `required` | Não | `boolean \| undefined` |  |
| `help` | Não | `boolean \| undefined` | Mostra o ícone de ajuda (12px). |
| `helpIcon` | Não | `IconSlot \| undefined` |  |
| `helpLabel` | Não | `string \| undefined` |  |
| `className` | Não | `string \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
