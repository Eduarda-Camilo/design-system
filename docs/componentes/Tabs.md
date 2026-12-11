# Tabs

Tabs (Figma 12694:10195): tablist com setas/Home/End; a aba ativa recebe aria-selected.

Fonte: [src/components/Tabs/Tabs.tsx](../../src/components/Tabs/Tabs.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Tabs } from '@eduarda.camilo/design-system/tabs';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Tabs.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `tabs` | Sim | `TabItem[]` |  |
| `value` | Não | `string \| undefined` |  |
| `defaultValue` | Não | `string \| undefined` |  |
| `onChange` | Não | `((id: string) => void) \| undefined` |  |
| `showIcon` | Não | `boolean \| undefined` | Mostra o ícone (Figma: add 24). |

## Estados e acessibilidade

Tablist/tab; setas e Home/End movem foco/seleção e ignoram abas desabilitadas. O consumidor implementa os painéis associados.
