# Footer

Footer (Figma 22048:275).

Fonte: [src/components/Footer/Footer.tsx](../../src/components/Footer/Footer.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Footer } from '@eduarda.camilo/design-system/footer';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Footer.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `device` | Não | `"desktop" \| "mobile" \| undefined` | Figma: Property 1 (Default / Mob). |
| `links` | Não | `FooterLink[] \| undefined` |  |
| `copyright` | Não | `ReactNode` |  |
| `notice` | Não | `ReactNode` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
