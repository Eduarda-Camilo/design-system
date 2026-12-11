# ActionIcon

Action Icon (Figma 5608:827): botão só com ícone. Estados reais via CSS.

Fonte: [src/components/Button/ActionIcon.tsx](../../src/components/Button/ActionIcon.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { ActionIcon } from '@eduarda.camilo/design-system/button';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/ActionIcon.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `aria-label` | Sim | `string` | Nome acessível (obrigatório: o botão não tem texto). |
| `variant` | Não | `ButtonVariant \| undefined` | Figma: Variant (Filled, Outline, Subtle, Light, IA). |
| `size` | Não | `ButtonSize \| undefined` | LG 56, MD 48, SM 40, XS 32. |
| `icon` | Não | `IconSlot \| undefined` | Ícone: nome do Material Symbols (snake_case do Figma, ex.: `'settings'`) ou um componente <svg> próprio. Padrão: `'add'`. |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
