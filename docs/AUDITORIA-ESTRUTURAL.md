# Auditoria estrutural

Auditoria de todos os componentes (reuso, tokens, exports, estados, CSS sem uso), feita sobre o código. Detalhe visual contra o Figma fica para a conferência da Eduarda. O que foi verificado fica protegido por **`tests/estrutura.spec.ts`** (roda sem navegador; falha se voltar cor fixa, fonte literal, tamanho de texto fixo, controle cru novo, token inexistente ou componente sem export).

## O que foi verificado e corrigido

| Critério | Resultado | Correção feita |
|---|---|---|
| Cores fixas (hex/rgb/hsl) | Nenhuma em CSS ou TSX. Únicas ocorrências: `#000`/`#fff` em máscaras do Avatar e do Button, que não pintam nada | — (exceção documentada no teste) |
| Família da fonte | Havia 76 declarações com `'Open Sans', sans-serif` escrito à mão | Todas trocadas por `var(--Family-Brand)`. Exceções por regra: Neo Sans Pro (itens da NAI), Material Symbols (ícones), fonte monoespaçada do `code` do editor |
| Tamanho, altura de linha e peso do texto | Dezenas de `font: 600 14px/20px` e `font-weight: 700` soltos | 28 atalhos `font:` e 86 pares `font-size/line-height` trocados pelos tokens `--Body-*`, `--Title-*`, `--Headline-*`, `--Caption-*` e `--Weight-*` (valores idênticos, então nada muda visualmente) |
| Tokens inexistentes | 5 usos de tokens que não existem (`--Background-Neutral-Neutral-300/400/500`, `--Background-Primary-Primary-100`, `--Icon-Neutral-Neutral-950`): o navegador ignorava a regra e o estado ficava sem cor | Checkbox/Radio desabilitado e marcado agora usam Neutral Overlay 300/400; ícone do tour usa Primary Overlay 100; ícone do Section Header usa Icon Neutral 900; amostra "Cinza" do editor usa Icon Neutral 500 |
| Controles crus (`button`, `input`…) | Contados por arquivo | Teto por arquivo no teste; só aumenta com justificativa. Lista de exceções abaixo |
| Exports e tipos | Todas as 56 pastas de `src/components` têm `index.ts`, todas estão em `src/index.ts` e cada componente exporta um tipo `…Props` | — (teste de exports) |
| Estados (hover, foco, disabled) | Todos pelos tokens (`--Background-*`, `--Stroke-*`, `--Text-*`, `--Icon-*`); foco com `--Stroke-Primary-Primary-600` | Os 5 tokens inexistentes acima eram os únicos estados sem token válido |
| CSS sem uso | `Button.icons.css`, `Checkbox.icons.css` e `ProgressBar.legacy.css` não são importados por nada | Esvaziados (só um comentário). Apagar os arquivos fica em `docs/LIMPEZA.md` (o ambiente não apaga arquivos no seu computador) |
| Reuso em Header (Menu Mobile) | Faltava o botão de abrir/fechar | `HeaderMobileMenu collapsible` com `IconButton` (decisão provisória, o Figma não mostra o botão) |
| Máscaras `var(--btn-icon)` | Continuam: servem a ícones passados como componente SVG (`iconMaskStyle`) | Mantidas de propósito |

## Dimensões fixas (px) em espaçamento, raio e tamanho de caixa

Ficam em px porque são as medidas lidas do Figma de cada componente e os tokens `--Spacing-*`/`--Size-*` não cobrem todas (por exemplo 34, 288, 296, 312). Os testes de medidas conferem cada uma. Só cores, fontes, texto e sombras foram obrigados a usar token.

## Exceções de controles crus (e por quê)

- Bases: Button, ActionIcon, IconButton, Avatar (botão de remover), NumberButton, Checkbox, Radio, Toggle, TextInput, TextArea, Search, PasswordInput, Select e DatePicker/TimePicker (campos nativos que usam as classes do `Field`).
- Seleção e navegação que não são botões de ação do DS: Tabs, Segmented, dias do Calendar, números da Pagination, cabeçalho do Collapse, Stepper, SliderDots, zona do UploadFile, opções do Select/TimePicker, itens de menu (Table, Rich Text, Sidebar, Header, Chat).
- Links em texto: Footer, Breadcrumbs, ação do Snackbar.
- Sem equivalente no DS: botões do Header (`HeaderButton`, avatar, chip de conta), Sidebar (botão com selo de 14px), Chat (`button_chat`, NAI, campo Search NAI).

## Componente → bases que usa

| Componente | Bases que usa | Controles crus restantes |
|---|---|---|
| AlertBox | Button, Icon | 0 |
| AreaIcon | Avatar, Icon | 0 |
| Avatar | Icon | 1 |
| Badge | — | 0 |
| BottomBar | ActionIcon, Tooltip | 0 |
| Breadcrumbs | Icon | 1 |
| Button | Icon | 3 |
| Calendar | ActionIcon, Button | 2 |
| Card | Button, Icon | 0 |
| Chat | Icon, IconButton, Search, Tag | 10 |
| Checkbox | — | 3 |
| CircularProgress | — | 0 |
| Collapse | Icon | 1 |
| Cropper | Button, Icon, IconButton, Slider | 0 |
| DataViz | Icon, ScrollArea (classe) | 0 |
| DatePicker | Icon, IconButton | 1 |
| EmptyState | Button, Icon | 0 |
| FeedbackAlert | Icon | 0 |
| Field | Icon | 0 |
| Filter | Button, Icon, IconButton | 0 |
| Footer | Logo | 1 |
| GuidedTour | Button, Icon | 0 |
| Header | Avatar, Button, Icon, IconButton, Logo, Tooltip | 5 |
| HighlightTermTooltip | ScrollArea | 0 |
| HolographicGradients | — | 0 |
| ListSectionItem | Checkbox, Icon, IconButton, Toggle | 0 |
| Logo | — | 0 |
| Modal | Button, Icon, IconButton | 0 |
| NumberButton | Icon | 2 |
| OutlineItem | Icon, IconButton | 0 |
| Pagination | Icon, IconButton | 2 |
| PasswordInput | IconButton | 1 |
| ProgressBar | — | 0 |
| RichTextEditor | Icon, IconButton, NumberButton, ScrollArea (classe) | 4 |
| ScrollArea | ScrollArea (classe) | 0 |
| Search | Icon | 2 |
| SectionHeader | ActionIcon, Icon, IconButton, Search | 0 |
| Segmented | Icon | 1 |
| Select | Icon, ScrollArea (classe) | 1 |
| Sidebar | Icon, Tooltip | 2 |
| Skeleton | — | 0 |
| Slider | — | 0 |
| SliderDots | — | 1 |
| Snackbar | Icon, IconButton | 1 |
| Stepper | Icon | 1 |
| Support | Button, Icon, IconButton, TextInput | 0 |
| Table | ActionIcon, Icon | 1 |
| Tabs | Badge, Icon | 1 |
| Tag | Icon | 0 |
| TextArea | — | 1 |
| TextInput | Icon | 1 |
| TimePicker | Icon, IconButton, ScrollArea (classe) | 3 |
| Toggle | — | 2 |
| Tooltip | — | 0 |
| UploadFile | Icon, IconButton, ProgressBar | 2 |
| Widget | — | 0 |
## Acessibilidade (revisão do Codex, bloco-alfa24)

Os testes de acessibilidade do Codex (`.codex-preparacao/pacote/tests/a11y-*.spec.ts`) foram trazidos para `tests/a11y.spec.ts`, usando o playground de testes em vez do catálogo do Storybook. As 6 falhas dele:

| Falha | Causa | Correção (só comportamento/ARIA, sem mudar visual) |
|---|---|---|
| Modal: Tab saía do diálogo | Não havia armadilha de foco | Com `overlay`, Tab e Shift+Tab circulam entre os controles do diálogo; foco fora do diálogo volta para dentro |
| Select: Home caía na opção desabilitada | `Home`/`End` iam direto para o primeiro/último item | Vão para a primeira/última opção habilitada |
| Tabs: setas paravam na aba desabilitada | Navegação por índice | Setas, Home e End pulam abas desabilitadas (com volta ao início/fim) |
| Calendar: seta direita não movia o foco | Sem teclado na grade | Setas ±1 dia, cima/baixo ±7, Home/End na semana, PageUp/PageDown troca de mês, atravessando meses; no modo simples sem `value`, o dia escolhido agora fica marcado |
| Toggle (axe, claro e escuro): `label` crítico | Não é defeito do componente: o exemplo do Codex montava o Toggle sem nome | Com `aria-label` (como o componente já documenta) passa nos dois temas; o teste novo usa o nome |

O teste do axe só roda onde `axe-core` e `@axe-core/playwright` estão instalados (devDependencies, a cargo do empacotamento do Codex); sem eles, é ignorado. Nos 11 componentes testados (claro e escuro) não há violação WCAG 2 A/AA e 2.1 AA.
