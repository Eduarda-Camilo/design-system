# UploadFile

Upload File (Figma 18647:26131): zona de soltar + lista de arquivos com progresso.

Fonte: [src/components/UploadFile/UploadFile.tsx](../../src/components/UploadFile/UploadFile.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { UploadFile } from '@eduarda.camilo/design-system/upload-file';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/UploadFile.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `label` | Não | `ReactNode` |  |
| `required` | Não | `boolean \| undefined` |  |
| `files` | Não | `UploadItem[] \| undefined` | Arquivos já enviados/em envio (controlado pelo app). |
| `onFiles` | Não | `((files: File[]) => void) \| undefined` | Chamado com os arquivos escolhidos (clique ou arrastar). |
| `onRemove` | Não | `((id: string) => void) \| undefined` |  |
| `accept` | Não | `string \| undefined` |  |
| `multiple` | Não | `boolean \| undefined` |  |
| `maxSize` | Não | `number \| undefined` | Tamanho máximo em bytes; arquivos maiores são recusados com mensagem. |
| `dropText` | Não | `ReactNode` |  |
| `formatInfo` | Não | `ReactNode` |  |
| `disabled` | Não | `boolean \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
