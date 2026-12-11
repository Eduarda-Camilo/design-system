# Skeleton

Skeleton (Figma 6027:1049): placeholder de carregamento com varredura; respeita prefers-reduced-motion.

Fonte: [src/components/Skeleton/Skeleton.tsx](../../src/components/Skeleton/Skeleton.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Skeleton } from '@eduarda.camilo/design-system/skeleton';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Skeleton.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `width` | Não | `string \| number \| undefined` |  |
| `height` | Não | `string \| number \| undefined` |  |
| `radius` | Não | `string \| number \| undefined` | Raio (padrão 12). |
| `static` | Não | `boolean \| undefined` | Desliga a animação (Figma: State = Start). |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
