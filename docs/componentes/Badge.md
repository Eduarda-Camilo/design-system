# Badge

Badge (Figma 5920:3307 e variantes). Número 22 px ou bolinha 8 px.

Fonte: [src/components/Badge/Badge.tsx](../../src/components/Badge/Badge.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Badge } from '@eduarda.camilo/design-system/badge';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Badge.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `variant` | Não | `BadgeVariant \| undefined` | Figma: Variant (Error, Warning, Info, Sucess, Disable). Padrão `error`. |
| `count` | Não | `number \| undefined` | Figma: Number = On → passe `count`. Sem `count` = Number Off (bolinha de 8 px). |
| `max` | Não | `number \| undefined` | Acima deste valor mostra "{max}+". Padrão 99. |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
