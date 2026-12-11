# Tag

Tag (Figma 6029:1994).

Fonte: [src/components/Tag/Tag.tsx](../../src/components/Tag/Tag.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Tag } from '@eduarda.camilo/design-system/tag';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Tag.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `variant` | Não | `TagVariant \| undefined` | Figma: Variant. Padrão `neutral`. |
| `fill` | Não | `"overlay-100" \| "overlay-200" \| undefined` | `overlay-100` (padrão, semântico por tema) ou `overlay-200` (2ª linha do Figma, primitivo). |
| `icon` | Não | `IconSlot \| undefined` | Ícone (Material Symbols ou componente <svg>). Padrão: 'add'. |
| `iconLeft` | Não | `boolean \| undefined` |  |
| `iconRight` | Não | `boolean \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
