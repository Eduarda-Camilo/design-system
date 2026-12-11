# Checkbox

Checkbox (Figma 1477:377). `<input type="checkbox">` nativo: teclado, foco, disabled e form funcionam.

Fonte: [src/components/Checkbox/Checkbox.tsx](../../src/components/Checkbox/Checkbox.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Checkbox } from '@eduarda.camilo/design-system/checkbox';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/Checkbox.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `label` | Não | `ReactNode` | Texto do rótulo. Sem rótulo = "No text" do Figma: passe `aria-label`. |
| `boxSide` | Não | `"left" \| "right" \| undefined` | Figma: Box Side. Padrão `left`. |
| `checkIcon` | Não | `IconSlot \| undefined` | Ícone de marcado (Material Symbols ou componente <svg>). Padrão: 'check' ("check" do Figma). |
| `rowClassName` | Não | `string \| undefined` | Classe da linha (<label>). |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
