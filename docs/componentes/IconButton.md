# IconButton

Botão só com o glifo, sem fundo nem preenchimento próprio: é como o Figma desenha o X de Modal/Filter/Support/Snackbar/Cropper, o voltar do Section Header,
o "mais" do List Section Item etc. (ícone solto, sem Action Icon). Base única de foco/reset; tamanho e cor vêm da classe de quem usa.
Para botão de ícone com estados do Figma (Filled, Outline, Subtle, Light, IA), use `ActionIcon`.

Fonte: [src/components/Button/IconButton.tsx](../../src/components/Button/IconButton.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { IconButton } from '@eduarda.camilo/design-system/button';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/IconButton.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `aria-label` | Sim | `string` | Nome acessível (obrigatório: o botão não tem texto). |
| `icon` | Sim | `IconSlot` | Nome do Material Symbols (snake_case do Figma) ou componente <svg>. |
| `iconClassName` | Não | `string \| undefined` | Classe do glifo (cada componente dimensiona o seu). |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
