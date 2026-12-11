# Modal

Modal (Figma 21573:151). Com `overlay`, fecha com Escape e clique no fundo, e devolve o foco ao fechar.

Fonte: [src/components/Modal/Modal.tsx](../../src/components/Modal/Modal.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Modal } from '@eduarda.camilo/design-system/modal';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Modal.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `title` | Sim | `ReactNode` |  |
| `description` | Não | `ReactNode` |  |
| `overlay` | Não | `boolean \| undefined` | Mostra o modal sobre um fundo escurecido (padrão false: só o painel, útil em docs/testes). |
| `onClose` | Não | `(() => void) \| undefined` |  |
| `primaryAction` | Não | `ModalAction \| undefined` |  |
| `secondaryAction` | Não | `ModalAction \| undefined` |  |
| `children` | Não | `ReactNode` | Conteúdo (Figma: slot "Itens"). |

## Estados e acessibilidade

Com overlay: Tab/Shift+Tab ficam no diálogo; Escape fecha e devolve foco ao acionador. O consumidor controla a montagem pelo onClose.
