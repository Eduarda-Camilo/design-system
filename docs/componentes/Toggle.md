# Toggle

Toggle / Switch (Figma 6034:960). `<input type="checkbox" role="switch">` nativo: use `checked`/`onChange`
(controlado) ou `defaultChecked`; sem texto visível, passe `aria-label`.

Fonte: [src/components/Toggle/Toggle.tsx](../../src/components/Toggle/Toggle.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Toggle } from '@eduarda.camilo/design-system/toggle';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Toggle.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `size` | Não | `"lg" \| "xs" \| undefined` | Figma: Size. LG 54×28 (padrão) ou XS 38×20. |
| `rowClassName` | Não | `string \| undefined` | Classe do <label> externo. |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
