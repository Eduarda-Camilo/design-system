# AvatarGroup

Lista de avatares empilhados. Passe os <Avatar> na ordem inversa de empilhamento (o CSS usa row-reverse).

Fonte: [src/components/Avatar/Avatar.tsx](../../src/components/Avatar/Avatar.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { AvatarGroup } from '@eduarda.camilo/design-system/avatar';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/AvatarGroup.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `extra` | Não | `number \| undefined` | Avatares excedentes ("+N"). |
| `size` | Não | `"md" \| "sm" \| "xs" \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
