# Limpeza verificada — 10/12/2026

Trabalho realizado em `.codex-preparacao/pacote`, branch `codex/etapas-1-a-5`. Os fontes do projeto original continuam separados do trabalho do Codex para permitir o trabalho simultâneo do Claude.

Foram removidos nesta rodada **20 arquivos**: 19 folhas CSS legadas e o teste obsoleto de símbolos, que continha apenas test.skip. A pesquisa de dependências executáveis não encontrou referências; comentários históricos não são imports. Nenhuma pasta realmente vazia permaneceu em components (0 remoções).

- `components/AlertBox/AlertBox.legacy.css`
- `components/Breadcrumbs/Breadcrumbs.legacy.css`
- `components/Calendar/Calendar.legacy.css`
- `components/Card/Card.legacy.css`
- `components/Collapse/Collapse.legacy.css`
- `components/Cropper/Cropper.legacy.css`
- `components/DataViz/DataViz.legacy.css`
- `components/EmptyState/EmptyState.legacy.css`
- `components/FeedbackAlert/FeedbackAlert.legacy.css`
- `components/Filter/Filter.legacy.css`
- `components/Footer/Footer.legacy.css`
- `components/GuidedTour/GuidedTour.legacy.css`
- `components/Header/Header.legacy.css`
- `components/Modal/Modal.legacy.css`
- `components/OutlineItem/OutlineItem.legacy.css`
- `components/Pagination/Pagination.legacy.css`
- `components/ProgressBar/ProgressBar.legacy.css`
- `components/SectionHeader/SectionHeader.legacy.css`
- `components/TimePicker/TimePicker.legacy.css`
- `tests/symbols.spec.ts`

Os três stubs já removidos na preparação anterior continuam removidos: `src/icons/symbols.tsx` (export vazio), `scripts/gen-symbols.mjs` (comentário de obsolescência) e `scripts/symbol-names.txt` (vazio).

Capturas, inventários e documentos usados pela suíte Figma foram preservados por serem dependências ativas. O CSS canônico de ProgressBar contém uma referência histórica ao backup em comentário; o comentário foi mantido para preservar o arquivo ativo byte a byte.

| Verificação | Antes | Depois |
| --- | --- | --- |
| npm run build | Passou | Passou |
| Testes axe/teclado/ARIA | 59 passaram, 0 falhas | 59 passaram, 0 falhas |
| Testes de empacotamento | 5 passaram | 5 passaram |
| Tipos do consumidor ESM/CJS | Passaram | Passaram |
| Arquivos protegidos e build | Referência de 807 arquivos | Todos idênticos byte a byte |
| Capturas claro/escuro | 18 referências | Zero diferenças de pixels/dimensões |

Não houve mudança observada no build, comportamento ou nas capturas verificadas. A suíte visual Figma recebida e seus orçamentos não foram alterados nem reexecutados integralmente.

Evidências: `artifacts/cleanup-*.json`, logs `cleanup-before-*.log`/`cleanup-after-*.log` e `artifacts/invariants/after-cleanup/comparison.json`. O inventário e a validação de caminhos estão em `scripts/cleanup-project.mjs`; ele usa remoções de arquivos individuais, sem delete recursivo da árvore de componentes.
