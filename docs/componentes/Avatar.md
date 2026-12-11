# Avatar

Avatar (Figma 17423:1580).

Fonte: [src/components/Avatar/Avatar.tsx](../../src/components/Avatar/Avatar.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Avatar } from '@eduarda.camilo/design-system/avatar';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Avatar.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `size` | Não | `AvatarSize \| undefined` | Figma: Size (XS 32, SM 40, MD 48, LG 70, XL 100). Padrão `md`. |
| `initials` | Não | `string \| undefined` | Iniciais (Type = Text). Ignorado se houver `src`. |
| `src` | Não | `string \| undefined` | URL da imagem (Type = Image). |
| `alt` | Não | `string \| undefined` |  |
| `selected` | Não | `boolean \| undefined` | Figma: State = Selected (anel). |
| `notification` | Não | `boolean \| undefined` | Figma: State = Notification (anel em gradiente IA). |
| `onRemove` | Não | `(() => void) \| undefined` | Mostra o botão remover (… + Remove) e chama o callback ao clicar. |
| `removeLabel` | Não | `string \| undefined` |  |
| `nai` | Não | `boolean \| undefined` | Avatar da NAI: a inicial usa Neo Sans Pro (único uso da fonte no Figma, junto do contador do Chat). |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
