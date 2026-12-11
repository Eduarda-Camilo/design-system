# Support

Suporte (Figma 20738:7304): formulário "Conte com a gente". Campos obrigatórios; envia os valores em onSubmit.

Fonte: [src/components/Support/Support.tsx](../../src/components/Support/Support.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Support } from '@eduarda.camilo/design-system/support';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Support.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `title` | Não | `ReactNode` |  |
| `description` | Não | `ReactNode` |  |
| `onClose` | Não | `(() => void) \| undefined` |  |
| `onSubmit` | Não | `((values: SupportValues) => void) \| undefined` |  |
| `submitLabel` | Não | `string \| undefined` |  |
| `maxLength` | Não | `number \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
