# Snackbar

Snackbar / Toast (Figma 6029:1429). Danger e Warning usam role=alert; os demais, status.

Fonte: [src/components/Snackbar/Snackbar.tsx](../../src/components/Snackbar/Snackbar.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Snackbar } from '@eduarda.camilo/design-system/snackbar';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Snackbar.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `state` | Não | `SnackbarState \| undefined` | Figma: State. |
| `size` | Não | `"desktop" \| "mobile" \| undefined` | Figma: Size = Desktop \| Mobile. |
| `title` | Sim | `ReactNode` |  |
| `description` | Não | `ReactNode` |  |
| `actionLabel` | Não | `ReactNode` |  |
| `onAction` | Não | `(() => void) \| undefined` |  |
| `onClose` | Não | `(() => void) \| undefined` |  |
| `closeLabel` | Não | `string \| undefined` |  |
| `autoHideMs` | Não | `number \| undefined` | Fecha sozinho (chama onClose) após N ms. Sem valor, fica até o usuário fechar. |
| `icon` | Não | `IconSlot \| undefined` |  |

## Estados e acessibilidade

Status/alert com anúncio atômico; não captura foco. O consumidor controla montagem, duração e eventual retorno do foco após remover o aviso.
