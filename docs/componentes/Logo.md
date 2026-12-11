# Logo

Logo SENAI. Letras em `--Brand-Text` e o acento em `--Brand-Accent` (tokens do tema).
Desenho único (Large) escalado para os 3 tamanhos do Figma com preserveAspectRatio="none".

Fonte: [src/components/Logo/Logo.tsx](../../src/components/Logo/Logo.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Logo } from '@eduarda.camilo/design-system/logo';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Logo.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `size` | Não | `LogoSize \| undefined` |  |
| `title` | Não | `string \| undefined` | Texto alternativo. Padrão "SENAI". Passe `""` para marcar como decorativo. |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
