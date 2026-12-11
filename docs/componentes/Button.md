# Button

Button (Figma 5608:389). Os estados Hover/Click/Disable são reais:
`:hover`, `:active` e `disabled` nativos — não há prop de estado.

Fonte: [src/components/Button/Button.tsx](../../src/components/Button/Button.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Button } from '@eduarda.camilo/design-system/button';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Button.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `variant` | Não | `ButtonVariant \| undefined` | Figma: Variant. Padrão `filled`. |
| `size` | Não | `ButtonSize \| undefined` | Figma: Size (LG 56, MD 48, SM 40, XS 32). Padrão `md`. |
| `iconPosition` | Não | `"left" \| "right" \| undefined` | Figma: Position Icon. Sem valor = Off. |
| `startIcon` | Não | `IconSlot \| undefined` | Ícone à esquerda: nome do Material Symbols (snake_case do Figma, ex.: `'search'`) ou um componente <svg> próprio. |
| `endIcon` | Não | `IconSlot \| undefined` | Ícone à direita. |
| `icon` | Não | `IconSlot \| undefined` | Atalho: ícone usado com `iconPosition` (padrão 'add', o placeholder genérico do Figma). |
| `fullWidth` | Não | `boolean \| undefined` | Largura 100%. |

## Estados e acessibilidade

Enter/Espaço ativam o botão nativo; disabled bloqueia a ativação.
