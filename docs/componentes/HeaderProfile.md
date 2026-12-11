# HeaderProfile



Fonte: [src/components/Header/Header.tsx](../../src/components/Header/Header.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { HeaderProfile } from '@eduarda.camilo/design-system/header';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/HeaderProfile.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `profiles` | Sim | `HeaderProfileOption[]` |  |
| `value` | Sim | `string` |  |
| `onValueChange` | Não | `((id: string) => void) \| undefined` |  |
| `open` | Não | `boolean \| undefined` |  |
| `defaultOpen` | Não | `boolean \| undefined` |  |
| `onOpenChange` | Não | `((open: boolean) => void) \| undefined` |  |
| `userName` | Não | `string \| undefined` |  |
| `userEmail` | Não | `string \| undefined` |  |
| `avatarSrc` | Não | `string \| undefined` |  |
| `label` | Não | `string \| undefined` | Texto do botão (padrão: rótulo do perfil ativo). Ex.: "Nome da Empresa - 00.000.000/0001-00". |
| `onAccount` | Não | `(() => void) \| undefined` |  |
| `onAdmin` | Não | `(() => void) \| undefined` |  |
| `extra` | Não | `ReactNode` | Conteúdo extra entre os perfis e as ações (ex.: pesquisa de empresa). |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
