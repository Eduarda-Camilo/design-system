# PasswordInput

Password Input (Figma 6107:840): campo de senha com botão de visibilidade. Focus/Typing são estados reais.

Fonte: [src/components/PasswordInput/PasswordInput.tsx](../../src/components/PasswordInput/PasswordInput.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { PasswordInput } from '@eduarda.camilo/design-system/password-input';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/PasswordInput.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `size` | Não | `"lg" \| "md" \| "sm" \| "xs" \| undefined` | Figma: Size. |
| `label` | Não | `ReactNode` |  |
| `required` | Não | `boolean \| undefined` |  |
| `help` | Não | `boolean \| undefined` |  |
| `error` | Não | `boolean \| undefined` |  |
| `message` | Não | `ReactNode` |  |
| `visible` | Não | `boolean \| undefined` | Figma: Visibility = on/off (controlado). |
| `defaultVisible` | Não | `boolean \| undefined` |  |
| `onVisibleChange` | Não | `((visible: boolean) => void) \| undefined` |  |
| `showLabel` | Não | `string \| undefined` |  |
| `hideLabel` | Não | `string \| undefined` |  |
| `rowClassName` | Não | `string \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
