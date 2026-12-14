# Design System DN — pacote React

Biblioteca React + TypeScript baseada nos componentes e tokens do Design System SENAI BR. Esta cópia prepara o nome `@eduarda.camilo/design-system` do briefing; o projeto original continua com `@senai-br/design-system`. Nenhum pacote foi publicado.

## Build e instalação local

```sh
# Nesta cópia, depois de instalar as dependências:
npm run build
npm run typecheck
npm run test:package
npm run test:package:types
npm pack

# No app consumidor, ajuste o caminho:
npm install /caminho/eduarda.camilo-design-system-0.2.0.tgz
```

React e React DOM são peer dependencies (`>=18`). MUI e Emotion continuam externos, como no projeto original. Os nomes dos pacotes ainda não foram publicados em registro.

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Button, Modal, RichTextEditor, Theme, Icon } from '@eduarda.camilo/design-system';

export function App() {
  return (
    <Theme mode="light">
      <Button startIcon="save" size="md">Salvar</Button>
      <Modal title="Exemplo" description="Conteúdo do modal">
        <RichTextEditor label="Descrição" />
      </Modal>
      <Icon name="settings" size={24} />
    </Theme>
  );
}
```

Também há entradas ESM/CommonJS com tipos por pasta:

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { Button, ActionIcon, IconButton } from '@eduarda.camilo/design-system/button';
import { Checkbox, Radio } from '@eduarda.camilo/design-system/checkbox';
import { Modal } from '@eduarda.camilo/design-system/modal';
import { RichTextEditor } from '@eduarda.camilo/design-system/rich-text-editor';
```

Os subcaminhos são as pastas em kebab-case: `TextInput` → `text-input`, `DataViz` → `data-viz`. `icon` e `theme` têm entradas próprias. O JavaScript é dividido por entrada e dependências compartilhadas.

Para carregar CSS somente dos componentes usados, importe a base uma vez e os estilos por entrada. As dependências de componentes base são incluídas automaticamente em cada entrada; a base separada evita repetir as fontes ao combinar componentes.

```tsx
import '@eduarda.camilo/design-system/base.css';
import '@eduarda.camilo/design-system/button/styles.css';
import '@eduarda.camilo/design-system/modal/styles.css';
import '@eduarda.camilo/design-system/rich-text-editor/styles.css';
```

Escolha o CSS completo ou a forma por componente. `examples/consumer` verifica as duas alternativas a partir do `.tgz` instalado.

## Temas, fontes e ícones

Use `<Theme mode="dark">` em uma região ou `data-theme="dark"` no `html`. O padrão é claro e os tokens originais foram preservados.

Open Sans 400/600/700 e Material Symbols Rounded 300 são incorporadas ao CSS. Não é necessário chamar Google Fonts. Use ligaduras como `save`, `check` e `settings` pelo componente `Icon` e pelos slots dos componentes. Os eixos e tamanhos continuam definidos no CSS canônico.

A fonte completa de símbolos foi mantida para aceitar nomes dinâmicos e preservar ligaduras. Sua origem tem 638.864 bytes. O CSS completo gerado tem aproximadamente 1,15 MB antes de gzip. Um subset exigiria restringir os nomes aceitos pelo consumidor; por isso não foi aplicado.

## Outras tecnologias

- `@eduarda.camilo/design-tokens`, em `packages/tokens`: CSS, JSON e SCSS dos tokens, sem React.
- `@eduarda.camilo/design-system-css`, em `packages/ds-css`: CSS completo com tokens e fontes, sem React em runtime.
- `@eduarda.camilo/design-system`, na raiz: React, tipos e CSS.

`npm run build:layers` prepara as duas primeiras camadas usando `dist/` e `lib/styles.css` já gerados. Após o build, use `npm pack ./packages/tokens` e `npm pack ./packages/ds-css`.

## Desenvolvimento e validação

`npm run dev` serve o playground na porta 5173. Evite iniciar outro nessa porta durante a execução visual original.

`npm run test:package` verifica as 59 entradas nos dois formatos, a renderização estática de Button/Modal/RichTextEditor e o CSS com fontes locais. `npm run test:package:types` verifica consumidores TypeScript ESM e CommonJS usando NodeNext.

A suíte visual existente continua em `npm test`. Não foi executada outra suíte visual completa nesta etapa, nem atualizado qualquer orçamento. O pacote foi instalado em um app Vite vazio: build, Button, Modal, RichTextEditor, fontes, ícones e temas foram verificados no navegador, com CSS completo e por componente.

O Storybook cobre 111 componentes exportados em 926 stories, com temas claro/escuro, variantes e estados. Cada componente tem README curto com props e exemplo em `docs/componentes/<Nome>/README.md`; os 111 exemplos compilam com `npm run docs:check`. Execute `npm run storybook` para abrir o catálogo na porta 6006 ou `npm run storybook:build` para gerar a versão estática. Regerar documentação e stories: `npm run docs:generate` e `npm run storybook:generate`.

`npm run test:a11y` executa somente os 59 testes de axe/teclado/ARIA, em servidor separado. Todos passaram antes e depois da limpeza. As correções autorizadas limitaram-se a ARIA, foco e rótulos, preservando os estilos e tokens. Consulte [acessibilidade](docs/ACESSIBILIDADE.md). O lint terminou com zero erros e 52 avisos existentes, sem autofix generalizado nos componentes.

O `.tgz` final também foi validado fora do projeto com Button/Modal/Card/Icon e um único CSS. A fonte de ícones carrega automaticamente; o Icon inline isolado ainda tem uma limitação de dimensionamento visual. Veja [empacotamento](docs/EMPACOTAMENTO.md).

CI sem testes visuais e publicação por tag foram configurados. A release depende da configuração do escopo npm e token/variável de habilitação; consulte [publicação](docs/PUBLICACAO.md). Não houve execução remota nem publicação. Tudo permanece na cópia isolada, na branch final `codex/etapas-1-a-5`. A [entrega](docs/ENTREGA-CODEX.md) registra as cinco etapas e a comparação antes/depois da limpeza.

Consulte [arquitetura](docs/ARQUITETURA.md), [diagnóstico desta preparação](docs/DIAGNOSTICO-PACOTE.md), [validação](docs/VALIDACAO-PACOTE.md) e [pendências existentes](docs/pendencias.md).

## Entradas por ecossistema: /react, /primevue e /tokens

```ts
import { Button } from '@eduarda.camilo/design-system/react'; // mesmo conteúdo da entrada "." (React)
import { DsPreset } from '@eduarda.camilo/design-system/primevue'; // preset PrimeVue 4, sem React
import '@eduarda.camilo/design-system/tokens'; // variáveis CSS; tokens.json traz os mesmos valores
```

Para usar o DS em um app Vue + PrimeVue (preset, Habilita, fonte, ícones Material Symbols e componentes sem equivalente), veja [VUE-PRIMEVUE.md](./VUE-PRIMEVUE.md).
