# Icon

Material Symbols Rounded, weight 300, Fill 0, Grade 0, opsz automático. A fonte é carregada do pacote local.

Fonte: [src/icons/Icon.tsx](../../src/icons/Icon.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Icon } from '@eduarda.camilo/design-system/icon';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Icon.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `name` | Sim | `IconSlot` | Nome do ícone (ligadura da fonte Material Symbols Rounded) ou componente <svg>. |
| `size` | Não | `number \| undefined` | Lado em px (largura e altura). Sem `size`, vale o tamanho da classe do slot. O opsz acompanha (20–48). |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
