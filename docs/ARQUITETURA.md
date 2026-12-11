# Arquitetura de distribuição

## Camadas e fonte de verdade

1. **Tokens — `@eduarda.camilo/design-tokens`:** `variables/` contém os exports do Figma; `build-tokens.js`, com Style Dictionary, gera CSS, JSON e SCSS em `dist/`. O empacotamento copia esses artefatos para `packages/tokens/dist`, sem alterar seus valores. Não inclui React ou fontes.
2. **CSS — `@eduarda.camilo/design-system-css`:** distribui as classes canônicas de `components/**/*.css`, tokens e fontes incorporadas ao CSS completo. Sem JavaScript de componentes nem dependência de React em runtime.
3. **React — `@eduarda.camilo/design-system`:** marcação e comportamento em `src/components`, com ESM/CJS e tipos. React, React DOM, MUI e Emotion permanecem externos ao bundle.

O nome anterior `@senai-br/design-system` permanece no projeto original. Esta cópia usa `@eduarda.camilo/design-system`, solicitado no briefing. Um consumidor existente precisará atualizar seus imports se migrar. Nenhum pacote foi publicado.

## Build e exports

`scripts/library-entries.mjs` descobre cada pasta com `index.ts`, usa seu nome em kebab-case e acrescenta `icon`, `theme` e a entrada principal. O mesmo inventário alimenta o Vite e o manifesto.

`npm run build:lib` prepara o manifesto, gera JavaScript ESM/CJS, emite declarações e prepara tipos para os dois sistemas de módulos, incluindo resolução NodeNext.

`npm run build` gera tokens com o script original, a biblioteca e as camadas. `npm run build:layers` apenas copia os artefatos existentes de `dist/` e `lib/styles.css` para os dois pacotes locais.

Na preparação paralela aos testes, os tokens existentes foram reutilizados; o gerador de tokens não foi executado. As pastas `packages/tokens` e `packages/ds-css` ainda não usam workspaces nem pipeline de publicação. A fonte canônica permanece nas pastas originais.

## Estilos e fontes

O consumidor React importa `@eduarda.camilo/design-system/styles.css` uma vez; as entradas JavaScript não injetam CSS. Open Sans e Material Symbols ficam incorporadas, sem serviço externo.

O JavaScript tem entradas por componente e chunks compartilhados. O CSS oferece a entrada completa e entradas por componente: importe `base.css` uma vez (tokens e fontes) e, por exemplo, `button/styles.css`. O gerador percorre imports/exports TypeScript para incluir dependências transitivas: Modal inclui Button e Icon; RichTextEditor inclui Button, NumberButton e Table. Nenhuma classe canônica é reescrita. A base explícita evita que bundlers inlineiem cópias das fontes para cada componente.

A fonte completa de símbolos foi preservada porque a API aceita nomes dinâmicos; um subset baseado apenas em strings literais do código poderia excluir ícones fornecidos pelo consumidor e quebrar ligaduras.

## Adaptadores futuros

Um adaptador pode ficar em `packages/web-components`, `packages/vue` ou `packages/angular`, com manifesto, build, testes e versão próprios. Essas pastas ainda não foram implementadas.

O adaptador importa o CSS e implementa marcação com as mesmas classes, API nativa do framework, estado, eventos, foco, teclado e ARIA. Não copia valores de tokens nem reescreve estilos. A camada CSS não fornece comportamento.

Valide consumo dos pacotes, comportamento, acessibilidade e fidelidade visual com os mesmos tokens/fontes. Um adaptador de outro framework não deve precisar de React.
