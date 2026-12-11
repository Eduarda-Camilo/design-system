# Revisão do trabalho do Codex

Somente leitura. A cópia isolada do Codex está em `.codex-preparacao/pacote` (tem Git próprio, branch atual `codex/storybook`).
Nada foi editado lá nem os artefatos dele foram regenerados.

## Primeira revisão — 10/12/2026, ~02h (horário de Brasília)

### Resumo

| Pergunta | Resposta |
| --- | --- |
| Tocou em componentes, tokens, tolerâncias ou testes visuais? | **Não.** `git diff 8f7d140` (snapshot inicial) em `src`, `components`, `variables`, `dist`, `foundations`, nos `tests/*figma*`, orçamentos, `tests/support` e `playground/harness.tsx` está vazio. |
| O que ele alterou fora disso? | `vite.config.ts` (+17 linhas: entradas por componente, saída ESM + CJS), `tsconfig.json` (+1), `package.json`/`package-lock.json`, `README.md`, `.gitignore`, `docs/`, `scripts/`, `tests/packaging/`, `packages/`, `examples/consumer/`, `tools/quality/`. |
| Arquivos novos de teste | `tests/a11y-axe.spec.ts`, `tests/a11y-keyboard.spec.ts`, `playground/a11y.html`, `playground/a11y.tsx`, `playwright.a11y.config.ts`. Não alterou testes existentes e não rodou `test:update-budgets`. |
| Commits | 4: snapshot, empacotamento, ferramentas, consumidor (branches `codex/empacotamento`, `codex/ferramentas`, `codex/consumidor`, `codex/storybook`). O Storybook, o lint e a CI ainda estão **sem commit** (aparecem como arquivos novos no `git status`). |
| Build, lint e testes dele rodam? | Pelos artefatos que ele deixou em `artifacts/`: build ESM+CJS com 59 entradas, typecheck sem erros, 4 testes de empacotamento passando, lint com **0 erros e 53 avisos** (165 arquivos). Eu não reexecutei, para não escrever na cópia dele. |
| O pacote `.tgz` instala em um app Vite? | **Sim, segundo o teste dele** (`artifacts/consumer-result.json`): instalado do `.tgz`, fontes Material Symbols Rounded e Open Sans carregadas, temas claro e escuro, Button, Modal (Esc e foco) e RichTextEditor passando, sem erros. Conferi a captura `consumer-light.png`: visual correto. |
| Tamanho | `package-size.json` com limites por entrada (JS do index ~37,8 KB gzip contra limite de 60 KB). |

### Problemas e riscos encontrados

1. **A cópia está desatualizada.** O snapshot dele é de 09/12 às ~19h. Depois disso o projeto principal mudou: hoje 10 arquivos de `src` e vários `components/**/*.css` e `tests/**` são mais novos que os da cópia (DataViz, HighlightTermTooltip, HolographicGradients, PasswordInput, RichTextEditor, Select, TimePicker, Card, specs e harness). Os `.tgz` (09/12 19h) foram gerados com a versão antiga. Antes de publicar, ele precisa ressincronizar a partir da pasta principal e refazer `pack`.
2. **A suíte de acessibilidade dele tem 6 falhas em 37** (`artifacts/a11y-results.json`: 31 passaram, 6 falharam). São achados reais de componentes, que ele corretamente não corrigiu:
   - Toggle (claro e escuro): violação do axe WCAG 2 A/AA.
   - Modal: o Tab não fica preso dentro do diálogo.
   - Select: a tecla Home não ignora a primeira opção desabilitada.
   - Tabs: a navegação por setas não pula a aba desabilitada.
   - Calendar: seta direita não move o foco para o dia seguinte.
   Isso precisa de decisão da Eduarda, porque mexe em componentes.
3. **Modo estrito do TypeScript**: `noUncheckedIndexedAccess` gera 115 erros em componentes e no harness (`artifacts/strict-audit.json`). Está só auditado, não ativado, o que é o certo.
4. **Nome do pacote**: o pacote dele se chama `@dn/ds` (e `@dn/tokens`, `@dn/ds-css`), enquanto o projeto principal se chama `@senai-br/design-system`. Precisa ser definido antes de publicar.
5. **Dependências**: continua com `@mui/material` e `@emotion/*` como peer. O pacote pede essas dependências ao consumidor, mesmo que o DS use ícones por fonte.
6. **Pendências que ele mesmo registrou**: Storybook gerado (112 arquivos em `stories/`) mas sem commit; CI (`.github/workflows/ci.yml` e `release.yml`) criada e nunca executada; `API-CONSISTENCIA.md` só lista divergências (Button `variant` x AlertBox `state` x FeedbackAlert `type`, Pagination controlada, etc.), sem alterar nada.
7. Aviso de ambiente: o runner de testes do Node falhou com `spawn EPERM` no sandbox dele; ele contornou com `--test-isolation=none` só nos testes de empacotamento.

### O que fazer a seguir (sugestão)

1. Pedir ao Codex para ressincronizar a cópia com a pasta principal (bloco-alfa23 em diante) e regenerar os `.tgz`.
2. Decidir o nome final do pacote e o escopo npm.
3. Decidir sobre as 6 falhas de acessibilidade (corrigir nos componentes por uma thread, com a Eduarda aprovando).
4. Commitar Storybook/lint/CI nas branches dele e rodar a CI uma vez.

## Segunda revisão — 8h (horário de Brasília)

_(pendente: será preenchida na revisão agendada)_
