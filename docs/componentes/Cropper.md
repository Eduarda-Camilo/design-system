# Cropper

Cropper (Figma 12694:9703): arraste a imagem e use o zoom (−/+ ou controle) para enquadrar no círculo.

Fonte: [src/components/Cropper/Cropper.tsx](../../src/components/Cropper/Cropper.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Cropper } from '@eduarda.camilo/design-system/cropper';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Cropper.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `title` | Sim | `ReactNode` |  |
| `description` | Não | `ReactNode` |  |
| `src` | Não | `string \| undefined` | Imagem a recortar; sem ela mostra o ícone de câmera (Figma: "Alterar/Atualize sua foto"). |
| `zoomable` | Não | `boolean \| undefined` | Mostra a linha de zoom (Figma: "Visualize sua nova foto"). |
| `value` | Não | `CropperValue \| undefined` |  |
| `defaultValue` | Não | `CropperValue \| undefined` |  |
| `onChange` | Não | `((v: CropperValue) => void) \| undefined` |  |
| `onClose` | Não | `(() => void) \| undefined` |  |
| `actions` | Não | `CropperAction[] \| undefined` | Botões (2 lado a lado, SM). |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
