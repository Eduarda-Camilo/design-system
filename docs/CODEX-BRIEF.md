# Briefing para o Codex: entrega do pacote do Design System DN

Objetivo: transformar este projeto em um pacote de biblioteca fácil de consumir e preparado para outras tecnologias. **Não altere os componentes nem os tokens** (veja "Não mexer").

## 1. Projeto e regras do DS

- Estrutura: `src/components/<Nome>/` (React + TypeScript), `components/<Nome>/*.css` (estilos de cada componente), `variables/` (tokens exportados do Figma), `build-tokens.js` (Style Dictionary), `dist/css` (tokens gerados), `playground/` (harness dos testes), `tests/` (Playwright), `docs/pendencias.md` (desvios conhecidos).
- Fonte oficial: **Open Sans**. Neo Sans Pro só nos itens da NAI (Avatar `nai`, selo do botão NAI do Chat).
- Ícones: sempre pelo componente `Icon` (fonte Material Symbols Rounded, Fill 0, peso 300, Grade 0, opsz automático, pacote `@material-symbols/font-300`). Nada de SVG baixado.
- Cores só por tokens (`var(--...)`), vindos do Figma via Style Dictionary. Sem hex nos componentes.
- Reuso obrigatório dos componentes base (Button, ActionIcon, IconButton, Checkbox, Radio, Toggle, Tag, Badge, Avatar, Tooltip, ProgressBar, Search, TextInput, TextArea, Select, NumberButton, Slider, Icon).
- **Não mexer**: `src/components/**`, `components/**/*.css`, `variables/**`, tokens gerados e `tests/**` (só adicione testes novos de empacotamento).

## 2. Como rodar

- `npm install`
- `npm run build:tokens` gera `dist/css/*` (tokens-light, tokens-dark, primitives…).
- `npm run build:lib` (Vite + tipos) e `npm run build` (tokens + lib).
- `npm run dev` abre o playground; `npm test` roda a suíte Playwright (Chrome do sistema). Rode a suíte completa **só no fim**; durante o trabalho, use `npx playwright test -g "<nome>"`.
- `npm run typecheck` deve passar sempre.

## 3. Entrega do pacote (critérios de aceite)

1. `import { Button } from '@dn/ds'` funciona já com tudo incluso.
2. Um único `import '@dn/ds/styles.css'` (ou injeção automática do CSS) sem configuração extra: CSS dos componentes, tokens claro/escuro, **Open Sans e Material Symbols embutidas** (hoje a fonte de ícones é ~640 KB; avaliar subset com os ícones usados, sem quebrar ligaduras).
3. Build em **ESM e CJS** com tipos TypeScript (`.d.ts`) para todos os exports.
4. Tree-shaking por componente: `import { Button } from '@dn/ds/button'` (um subcaminho por pasta de componente) e CSS por componente quando possível.
5. `package.json` com `exports` (principal, subcaminhos, `styles.css`, tokens), `sideEffects` (marcar só CSS), `peerDependencies` de `react`/`react-dom`, `files`, `types`.
6. Teste de empacotamento: instalar o pacote gerado (`npm pack`) em um app React vazio (Vite) e renderizar Button, Modal e RichTextEditor com ícones e fonte visíveis.

## 4. Camadas para outras tecnologias

- Tokens como pacote próprio (`@dn/tokens`): CSS custom properties, JSON e SCSS, gerados do mesmo Style Dictionary, sem depender de React.
- CSS dos componentes independente de React (classes BEM atuais), publicável como `@dn/ds-css`.
- Organizar as pastas para depois haver adaptadores (`packages/web-components`, `packages/vue`, `packages/angular`) reaproveitando tokens e CSS, sem reescrever estilos. Um monorepo simples (workspaces) é bem-vindo.
- Documentar o caminho em `docs/ARQUITETURA.md`: camadas (tokens → CSS → React), como adicionar um adaptador novo e o que cada um precisa reimplementar (só marcação e comportamento).

## 5. Documentação e qualidade

- Storybook com todos os componentes e estados (claro e escuro).
- README de uso (instalação, import, tema claro/escuro, ícones, fontes) e uma página por componente (props, estados, acessibilidade).
- Testes de acessibilidade com axe nos componentes principais.
- Limpar pastas vazias, `*.legacy.css`, `docs/*` antigos e arquivos obsoletos (por exemplo `symbols.tsx`, `gen-symbols.mjs`, `symbol-names.txt`, `tests/symbols.spec.ts` se ainda existirem) e **listar o que foi removido** em `docs/LIMPEZA.md`.

## 6. Forma de trabalho

- Trabalhe em uma branch ou cópia separada do projeto.
- Rode a suíte completa apenas no fim e anexe o resultado.
- Se algum componente precisar de ajuste para empacotar, **não edite**: registre em `docs/pendencias.md` e avise.

## 7. Tarefas extras (não dependem do Figma)

Cada tarefa vira **um commit pequeno em branch separada** (ex.: `codex/eslint`, `codex/ci`). A Eduarda roda o `npm test` completo por conta própria; rode só testes pontuais.

1. **Testes de comportamento, teclado e ARIA por componente** (novos arquivos em `tests/a11y-*.spec.ts`): abrir/fechar, foco, Esc, setas, Enter/Espaço, roles e `aria-*` corretos (Modal, Select, Tabs, Segmented, Slider, Calendar, Pagination, RichTextEditor, menus).
2. **ESLint, Prettier e tsconfig estrito** (`strict`, `noUncheckedIndexedAccess` se viável): corrigir avisos **sem mudar o visual nem o DOM/classes**; formatação em commit separado.
3. **CI no GitHub Actions**: `build:tokens`, `typecheck`, lint e testes (Playwright com cache dos navegadores).
4. **Versionamento e publicação**: changesets, `CHANGELOG.md`, publicação por tag e checagem de tamanho do pacote (ex.: `size-limit`) com limite por entrada.
5. **Documentação gerada**: página por componente (props, variantes, exemplos) a partir dos tipos TypeScript (ex.: `react-docgen-typescript`), mais um documento de tokens gerado de `dist/css` (nome, valor claro/escuro, uso).
6. **Revisão de consistência de API** entre componentes (`size`, `variant`, `disabled`, `onChange`, `value`/`defaultValue`, `aria-label`): só **listar** em `docs/API-CONSISTENCIA.md` o que for inconsistente e propor alias compatível; **não quebrar** quem já usa e não renomear sem aprovação.
7. Storybook, empacotamento e README (seções 3 a 5 acima).

## 8. Proibido (reforço)

- Visual dos componentes (`components/**/*.css`, `src/components/**`), tokens (`variables/**`, `dist/css/**`), e **testes visuais e de medidas contra o Figma** (`tests/specs-figma-*.spec.ts`, `tests/figma-visual.spec.ts`, orçamentos de pixel). Se um lint ou tipo exigir mexer neles, registre em `docs/pendencias.md` e peça aprovação.
- Não rodar `test:update-budgets`.
