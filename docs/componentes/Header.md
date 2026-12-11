# Header

Header (Figma 1165:1239): logo à esquerda (Large no Desktop, Medium nos demais) e ações à direita.

Fonte: [src/components/Header/Header.tsx](../../src/components/Header/Header.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Header } from '@eduarda.camilo/design-system/header';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Header.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `device` | Não | `"desktop" \| "notebook" \| "tablet" \| "mobile" \| undefined` | Figma: Devices. |
| `children` | Não | `ReactNode` | Lado direito (Perfil, Dark-Light, Menu…). |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
