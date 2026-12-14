# Design System SENAI BR (React)

Tokens e componentes **React + TypeScript** fiéis ao Figma
([Design System DN](https://www.figma.com/design/KDg6yfY533rksuzdYeYnmm/Design-System-DN), file key `KDg6yfY533rksuzdYeYnmm`).

```
Figma Variables → variables/ (export) → Style Dictionary → dist/ (CSS, SCSS, JSON, JS)
                                                          ↓
                    components/<X>/<X>.css (CSS fiel ao Figma, usa os tokens)
                    ícones: Material Symbols Rounded 300 (SVG, máscara CSS, herdam a cor do estado)
                                                          ↓
                    src/ (componentes React) → vite build → lib/ (index.js, styles.css, types/)
```

## Uso

```bash
npm install
npm run build          # tokens + biblioteca (lib/)
npm run dev            # playground React em http://localhost:5173
```

```tsx
import '@eduarda.camilo/design-system/styles.css'; // tokens (Light/Dark) + fonte Open Sans + CSS dos componentes
import { Button, ActionIcon, Tag, Checkbox, Radio, ScrollArea, Avatar, Toggle, ProgressBar, Badge, Tooltip, Logo, NumberButton, CircularProgress, Search, TextArea, Pagination, Calendar, AreaIcon, Table, Theme } from '@eduarda.camilo/design-system';
import { SaveIcon } from '@eduarda.camilo/design-system';

<Theme mode="light">
  <Button variant="filled" size="md" startIcon={SaveIcon}>Salvar</Button>
  <ActionIcon variant="outline" size="sm" aria-label="Adicionar" />
  <Tag variant="success" iconLeft>Aprovado</Tag>
  <Checkbox label="Aceito os termos" />
  <Avatar size="lg" initials="N" notification />
</Theme>
```

Tema Dark: `<Theme mode="dark">` ou `<html data-theme="dark">`. A fonte Open Sans é autohospedada (`@fontsource/open-sans`): o build não depende do Google Fonts.

## Uso no Vue + PrimeVue

O pacote tem entradas separadas: `/react` (componentes), `/primevue` (preset PrimeVue 4, sem React) e `/tokens` (variáveis CSS e JSON), todas geradas dos mesmos tokens. Guia completo, com ícones Material Symbols e lista de componentes sem equivalente: [docs/VUE-PRIMEVUE.md](docs/VUE-PRIMEVUE.md).

## Ícones (Material Symbols, fonte local)

Os ícones são os do Figma: **Material Symbols Rounded, weight 300, Fill 0 (outlined), Grade 0**, com o tamanho óptico (`opsz`, 20–48) acompanhando o tamanho do ícone. Usam a **fonte variável** do pacote `@material-symbols/font-300` (`rounded.css`), importada pelo próprio `Icon` e embutida no `styles.css`: não há SVG gerado nem link externo do Google Fonts, e a fonte carrega sozinha.
O ícone é o **nome** em snake_case, igual ao nome do nó no Figma (`settings`, `arrow_back_ios`, `finance_mode`): `<Icon name="settings" size={24} />`. Os componentes recebem o nome como slot: `<Button startIcon="save">`, `<ActionIcon icon="delete" aria-label="Excluir" />`, `<Tag icon="check" iconLeft>`, `<Checkbox checkIcon="check">`. Padrões: `add`, `check`, `remove`. Também dá para passar um componente <svg> próprio (vira máscara CSS).
Os eixos ficam em `components/Icon/Icon.css` (`'FILL' 0, 'GRAD' 0`, weight 300, `font-optical-sizing: auto`). O invólucro `.ms-icon` mantém as cores dos estados e o gradiente do Button IA (via `background-clip: text`).

## Componentes (6 base, node do Figma)

| Componente | Props principais | Figma |
|---|---|---|
| `Button` | `variant` filled/outline/subtle/light/ia · `size` lg/md/sm/xs · `iconPosition` left/right · `disabled` | 5608:389 |
| `ActionIcon` | `variant` · `size` · `aria-label` (obrigatório) · `disabled` | 5608:827 |
| `Tag` | `variant` success/info/warning/danger/neutral/outline · `fill` overlay-100/200 · `iconLeft`/`iconRight` | 6029:1994 |
| `Checkbox` / `Radio` (+ `CheckboxGroup`/`RadioGroup`) | `label` · `boxSide` left/right · sem `label` = "No text" (use `aria-label`) | 1477:377 |
| `ScrollArea` | `orientation` vertical/horizontal | 6104:5258 |
| `Toggle` | `size` lg/xs · `checked`/`defaultChecked` · `disabled` | 6034:960 |
| `ProgressBar` | `value` · `title` · `layout` stacked/inline · `showPercentage` | 18641:699 |
| `Badge` | `variant` error/warning/info/success/disable · `count` (sem count = bolinha) · `max` | 5920:3307 |
| `Tooltip` / `TooltipBubble` | `content` · `placement` (12 posições) · `open` | 6034:1213 |
| `Logo` | `size` lg/md/sm | 3677:10869 |
| `NumberButton` | `size` lg–xs · `value`/`defaultValue` · `min`/`max`/`step` · `onChange` | 14662:31020 |
| `CircularProgress` | `value` 0–100 · `size` | 6096:15028 |
| `Search` | `size` lg–xs · `label` · `required` · `help` · `icon` · `error`/`message` | 6110:532 |
| `TextArea` | `label` · `maxLength` + `showCounter` · `error`/`message` | 6110:467 |
| `Pagination` | `page` · `pageCount` · `onPageChange` · `siblingCount` · `boundaryCount` (janela simétrica estilo MUI) · `goTo` | 5223:314 |
| `Calendar` / `CalendarDay` / `CalendarWeek` | visões month/months/years · `mode="range"` com `value`/`onChange` `{ start, end }` · `getMarkers` · agenda 144×144 com eventos | 12694:2578 / 12694:2522 / 18819:2907 |
| `AreaIcon` | `area` (22 áreas + icon/icon-subtle/avatar) · `size` md/sm · `icon` | 15508:957 |
| `Table` / `TableRow` / `TableCell` / `TableContainer` / `TableDropdown` / `TableOptions` | `variant` default/secondary · `selected` · slots de célula | 23481:2117 / 19004:24037 |
| `AlertBox` | `state` info/success/danger/warning · `device` desktop/mobile · `primaryAction`/`secondaryAction` | 1349:4736 |
| `Breadcrumbs` | `items` · `size` md/sm · `maxItems` | 94:7170 |
| `BottomBar` | `items` (ícone + label; hover vira MD com tooltip) | 991:7131 |
| `Card` / `CardSample` / `CardIcon` | slots de cabeçalho, imagem, progresso, infos, tags, ações · `hovered` | 7731:291 / 22461:13726 |
| `Collapse` | `title` · `description` · `progress` · `open`/`defaultOpen` · slot de conteúdo | 12694:9202 |
| `EmptyState` | `title` · `description` · `icon` · `primaryAction`/`secondaryAction` | 7965:5381 |
| `FeedbackAlert` | `type` error/warning/success/info/neutral · `title` · `description` | 24190:165 |
| `Filter` | `title` · slot de opções · `onApply`/`onClear`/`onClose` | 24451:2598 |
| `DatePicker` | `size` lg–xs · máscara dd/mm/aaaa · calendário em popover · `error`/`message` | 18852:1211 |
| `Cropper` | `src` · arraste + zoom · `zoomable` · `actions` | 12694:9703 |
| `Footer` | `device` desktop/mobile · `links` · `copyright` · `notice` | 22048:275 |
| `HighlightTermTooltip` | conteúdo com rolagem · seta inferior | 24802:7828 |
| `ListSectionItem` | `title` · `description`/`description2` · `visualIcon`/`avatar` · `tag` · `selected` · `enabled` · `onMore` | 1537:4807 |
| `Modal` | `title` · `description` · `primaryAction`/`secondaryAction` · `overlay` · `onClose` | 21573:151 |
| `GuidedTourTooltip` / `GuidedTourModal` / `GuidedTourActions` | `placement` · `align` · `kind` step/progressive · `step`/`total` · `onPrev`/`onNext` · `image` | 6676:983 / 6669:8900 / 6676:1115 |
| `Header` / `HeaderButton` / `ThemeToggleButton` / `HeaderProfile` / `HeaderMenu` / `HeaderMobileMenu` | `device` desktop/notebook/tablet/mobile · `kind` menu/header/mobile-menu · `profiles`/`value`/`open` · `actions` · `items` | 1165:1239 / 21600:1239 / 21600:1924 / 24286:18563 / 21765:12693 / 23456:7402 |
| `OutlineItem` | `level` 1–3 · `index` · `selected` (mostra ações) · `actions` · `onAction` | 24199:926 |
| `PasswordInput` | `size` lg–xs · `label` · `required` · `help` · `error`/`message` · `visible`/`defaultVisible` | 6107:840 |
| `SectionHeader` | `title` · `description` · `device` · `onBack` · `search` · `onFilter` · slot | 24591:12975 |
| `Segmented` | `options` · `value`/`defaultValue` · `onChange` · `showIcon` (radiogroup, setas navegam) | 6027:843 |
| `Skeleton` | `width` · `height` · `radius` · `static` | 6027:1049 |
| `SliderDots` | `count` 3–5+ · `index` · `onChange` | 24811:18473 |
| `Snackbar` | `state` danger/success/warning/info · `size` desktop/mobile · `title` · `description` · `actionLabel` · `onClose` · `autoHideMs` | 6029:1429 |
| `TextInput` | `size` lg–xs · `label` · `required` · `help` · `icon` · `error`/`success`/`message` | 1124:707 |
| `Select` | `size` lg–xs · `options` · `value`/`defaultValue` · `onChange` · `error`/`message` (combobox + listbox, teclado) | 1124:1007 |
| `Step` / `Stepper` | `steps` · `current` · `onStepChange` | 12694:10091 |
| `Tabs` | `tabs` (ícone, `count`) · `value`/`defaultValue` · `onChange` (tablist, setas) | 12694:10195 |
| `Widget` | `size` xs–xl · `viewport` 1920/1440/mobile · `padding` tight/loose | 6129:10715 / 6129:10773 |
| `Support` | `title` · `description` · `onSubmit` · `onClose` | 20738:7304 |
| `TimePicker` | `size` lg–xs · `value` "HH:MM" · `minuteStep` · popover de horas/minutos | 18753:2716 |
| `UploadFile` | `files` (progresso) · `onFiles` · `onRemove` · `accept` · `maxSize` · arrastar e soltar | 18647:26131 |
| `Sidebar` / `SidebarButton` | `items` · `selectedId` · `apps` · `badge` | 21592:856 / 21592:599 |
| `RichTextEditor` | `defaultValue` (HTML) · `onChange` · `placeholder` · barra de formatação | 18536:24047 |
| `Avatar` (+ `AvatarGroup`, `RemoveButton`) | `size` xs–xl · `initials`/`src` · `selected` · `notification` · `onRemove` | 17423:1580 |
| `ChartCard` · `BarChart` · `LineChart` · `AreaChart` · `PieChart` · `RadarChart` · `RadialBarChart` · `MetricCard` · `StackedProgress` · `TopCourses` | `title` · `subtitle` · `categories` · `series` · `data` · `variant` · `trend` | 5847:2154 |
| `ChatBubble` (user · nai · default · load · file · audio · audio-error, `sources`, `tags`, `menu`) · `ChatMapBubble` · `ChatImageBubble` · `ChatActionButton` | `variant` · `device` · `menu` · `onAction` | Chat 6096:14960 / 16841:6376 / 17127:45668 |
| `ChatMenuOption` · `ChatOptions` · `ChatSecondMenuButton` · `ChatLoad` · `ChatNaiButton` · `ChatInput` · `ChatEmojiBox` · `ChatAttachment` · `ChatConversations` · `ChatInitiatives` · `ChatWidgetsPanel` | `option` · `mode` (desktop/mobile) · `selected` · `onSend` · `items` | Chat 25522:18345 / 25522:18094 / 25558:50553 |

**Estados são reais**: Hover/Click/Focus/Disable são `:hover`, `:active`, `:focus-visible` e `disabled` nativos. Não existe prop `state`.
Foco visível e `Selected+Disabled` não existem no Figma: são extras de acessibilidade/input nativo.

## Testes (`npm test`)

* `tests/figma-visual.spec.ts` — renderiza o React e compara **com as capturas do Figma** (`docs/<componente>/figma/*.png`), recorte a recorte
  (Button 480 variações, Action Icon 160, Checkbox/Radio 48, Tags 24, Avatar 100; Light e Dark). Hover/Click usam `CSS.forcePseudoState`
  (regras `:hover/:active` reais). Cada grupo tem um **orçamento por sistema operacional** em `tests/figma-budgets.json` (plataforma sem calibração usa o do Linux + 4 pontos; calibre com `npm run test:update-budgets`) (% máx. de pixels fora da tolerância e desvio
  máx. de dimensão): o teste falha se piorar. Tiras Figma | Código | Diff em `test-results/figma/`.
  O resíduo atual (~3% no Button) é anti-aliasing do texto (renderizador do Figma × Chromium); formas, cores e dimensões batem (0 px de desvio).
* `tests/states-real.spec.ts` — estados via mouse/teclado reais contra os tokens dos bindings do Figma, acessibilidade (teclado, nome acessível).
* `tests/scrollbars-figma.spec.ts` — espessura e cores de track/thumb contra a captura do Figma.
* `npm run sync:check` — falha se `dist/` não for idêntico ao que `variables/` gera. Para trazer mudanças do Figma: reexporte as variáveis,
  `npm run build:tokens` e veja o `git diff`.

Atualizar capturas do Figma: salve o PNG do nó em `docs/<componente>/figma/` (nome `<node-id>-<tema>.png`) e o inventário de posições (x/y/largura/altura de cada variante).
Para apertar o orçamento, reduza os números em `tests/figma-budgets.json`.

## Estrutura

* `variables/` — export das variáveis do Figma (fonte da verdade dos tokens)
* `dist/` — tokens gerados (não versionado; `npm run build:tokens`)
* `components/<X>/<X>.css` — CSS canônico de cada componente
* `src/` — componentes React; `playground/` — galeria e harness dos testes
* `docs/<componente>/` — capturas e inventários do Figma usados nos testes

Os 21 componentes restantes (pastas em `components/` vazias ou só com HTML legado) ainda não foram portados.


## Testes dos componentes 7–12
`tests/specs-figma.spec.ts` confere geometria, tipografia e tokens contra valores lidos do Figma via Plugin API (não há PNGs do Figma: o proxy da nuvem bloqueia `www.figma.com`). Comparação de pixels pode ser adicionada depois.
