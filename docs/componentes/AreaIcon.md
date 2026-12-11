# AreaIcon

Area Icons+Avatar (Figma 15508:957).

Fonte: [src/components/AreaIcon/AreaIcon.tsx](../../src/components/AreaIcon/AreaIcon.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { AreaIcon } from '@eduarda.camilo/design-system/area-icon';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/AreaIcon.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `area` | Não | `"icon" \| "comercial" \| "gerencial" \| "infraestrutura-informacao-comunicacao" \| "quimica" \| "eletronica-automacao" \| "metalmecanica" \| "operacao-transporte" \| "protecao-reabilitacao-ecossistemas" \| "comunicacao-midiatica" \| "desenvolvimento-sistemas" \| "saude-bem-estar" \| "seguranca" \| "manutencao-operacao" \| "mineracao-extracao" \| "operacoes-financeiras" \| "textil-vestuario" \| "construcao-obras" \| "design" \| "gestao-seguranca" \| "manufatura" \| "materiais" \| "sistemas-energia" \| "producao-alimenticia" \| "icon-subtle" \| "avatar" \| undefined` | Figma: Type = área. Também `icon`/`icon-subtle` (genérico, cor primária) e `avatar`. |
| `size` | Não | `AreaIconSize \| undefined` | Figma: Size (Medium 48 / Small 40). |
| `icon` | Não | `IconSlot \| undefined` | Substitui o ícone (slot). |
| `initials` | Não | `string \| undefined` | Para `area="avatar"`. |
| `src` | Não | `string \| undefined` |  |
| `alt` | Não | `string \| undefined` |  |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
