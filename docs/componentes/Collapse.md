# Collapse

Collapse / Accordion (Figma 12694:9202). Estados Default e Opened.

Fonte: [src/components/Collapse/Collapse.tsx](../../src/components/Collapse/Collapse.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Collapse } from '@eduarda.camilo/design-system/collapse';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Collapse.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `title` | Sim | `ReactNode` |  |
| `description` | Não | `ReactNode` |  |
| `progress` | Não | `number \| undefined` | 0–100: barra de progresso verde com percentual. |
| `open` | Não | `boolean \| undefined` |  |
| `defaultOpen` | Não | `boolean \| undefined` |  |
| `onOpenChange` | Não | `((open: boolean) => void) \| undefined` |  |
| `children` | Não | `ReactNode` | Conteúdo exibido quando aberto (Figma: slot "media content"). |

## Estados e acessibilidade

Botão com aria-expanded e aria-controls; região aberta recebe nome pelo cabeçalho. Enter/Espaço alternam sem perder foco.
