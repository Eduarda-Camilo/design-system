# Segmented

Segmented (Figma 6027:843): grupo de botões exclusivos (radiogroup, setas navegam).

Fonte: [src/components/Segmented/Segmented.tsx](../../src/components/Segmented/Segmented.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Segmented } from '@eduarda.camilo/design-system/segmented';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Segmented.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `options` | Sim | `SegmentedOption[]` |  |
| `value` | Não | `string \| undefined` |  |
| `defaultValue` | Não | `string \| undefined` |  |
| `onChange` | Não | `((value: string) => void) \| undefined` |  |
| `showIcon` | Não | `boolean \| undefined` | Mostra o ícone (Figma: add 18). Cada opção pode trazer o seu. |

## Estados e acessibilidade

Radiogroup/radio; setas movem foco e seleção.
