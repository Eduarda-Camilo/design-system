# ProgressBar

Progress Bar (Figma 18641:699). `role="progressbar"` com aria-valuenow.

Fonte: [src/components/ProgressBar/ProgressBar.tsx](../../src/components/ProgressBar/ProgressBar.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { ProgressBar } from '@eduarda.camilo/design-system/progress-bar';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/ProgressBar.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `value` | Sim | `number` | Progresso de 0 a 100. |
| `title` | Não | `ReactNode` | Texto do título (Figma: "Title Exemple"). Também vira o nome acessível. |
| `layout` | Não | `"stacked" \| "inline" \| undefined` | Figma: Variante 1 = percentual na linha do título (`stacked`, padrão). Variante 2 = barra e percentual lado a lado (`inline`). |
| `showPercentage` | Não | `boolean \| undefined` | Mostra o percentual (padrão: sim). |
| `aria-label` | Não | `string \| undefined` | Nome acessível quando não há `title`. |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
