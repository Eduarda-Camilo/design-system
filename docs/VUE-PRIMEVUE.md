# Design System no Vue + PrimeVue 4

Este documento mostra como usar o visual do Design System (tokens, tipografia, ícones) em um app **Vue 3.5 + PrimeVue 4** no modo estilizado, como o Habilita. **Os componentes não são recriados em Vue**: o que vai para o Vue é o **tema** (um preset do PrimeVue gerado dos mesmos tokens do DS) e os **ícones** (Material Symbols). Quem usa React continua usando os componentes React.

## 1. Entradas do pacote

Cada time importa só o que usa. Tudo é gerado da mesma fonte de tokens (`variables/`, o export das variáveis do Figma).

| Entrada | O que tem | Precisa de |
| --- | --- | --- |
| `@eduarda.camilo/design-system/react` | Componentes React (igual à entrada `.` de hoje; as pastas, como `/button`, continuam) | `react`, `react-dom` |
| `@eduarda.camilo/design-system/primevue` | Preset PrimeVue 4 (`DsPreset`, `DsHabilitaPreset`, `createDsPreset`) e o mapa de ícones | `@primeuix/themes` (e `primevue`). **Não depende de React.** |
| `@eduarda.camilo/design-system/primevue/icons.css` | Classes `ms` / `ms-*` (Material Symbols) | fonte Material Symbols |
| `@eduarda.camilo/design-system/primevue/icons-compat.css` | Faz `pi pi-check` etc. renderizarem Material Symbols, sem mudar o código | fonte Material Symbols |
| `@eduarda.camilo/design-system/primevue/holographic.css` | Holographic Gradients (mesmo CSS do componente do DS), com as cores do preset | `DsPreset` ou `DsHabilitaPreset` |
| `@eduarda.camilo/design-system/tokens` | Todas as variáveis CSS (`--Background-Primary-Primary-700`, `--Corner-XS`, ...) num arquivo | nada |
| `@eduarda.camilo/design-system/tokens.json` | Os mesmos tokens em JSON (chaves = nome da variável sem `--`) | nada |

`react`, `react-dom` e `@primeuix/themes` são peer dependencies **opcionais**: quem usa só `/primevue` ou `/tokens` não precisa instalar React. A entrada `/primevue` é só ESM (o `@primeuix/themes` também é).

## 2. Instalação

```sh
npm install @eduarda.camilo/design-system
npm install primevue @primeuix/themes @fontsource/open-sans @material-symbols/font-300
```

(`primevue` 4.x e `@primeuix/themes` 1.x ou 2.x. Se o app já usa `@primevue/themes`, migre para `@primeuix/themes`, que é o pacote atual do PrimeVue 4.)

## 3. Usar o preset

```ts
// main.ts
import { createApp } from 'vue';
import PrimeVue from 'primevue/config';
import ToastService from 'primevue/toastservice';
import ConfirmationService from 'primevue/confirmationservice';

// Fontes (veja a seção 4)
import '@fontsource/open-sans/400.css';
import '@fontsource/open-sans/600.css';
import '@fontsource/open-sans/700.css';
import '@material-symbols/font-300/rounded.css';
import '@eduarda.camilo/design-system/primevue/icons.css';

import { DsPreset } from '@eduarda.camilo/design-system/primevue';
import App from './App.vue';

createApp(App)
  .use(PrimeVue, {
    theme: {
      preset: DsPreset,
      options: {
        darkModeSelector: '[data-theme="dark"]', // mesmo seletor do DS; o padrão do PrimeVue é .p-dark
        cssLayer: false, // ou { name: 'primevue', order: 'reset, primevue' } se o app usa layers
      },
    },
  })
  .use(ToastService)
  .use(ConfirmationService)
  .mount('#app');
```

### Tema padrão e Habilita

- `DsPreset`: tema padrão do DS (primária laranja `#BF340F` nos botões, secundária azul).
- `DsHabilitaPreset`: variante **Habilita**, a mesma troca de `themes/tema-habilita.css` (primária azul `#123F7E`, secundária laranja). Os valores são lidos desse arquivo, então não há uma segunda fonte para manter.
- `createDsPreset({ variant: 'habilita' })` devolve o mesmo que `DsHabilitaPreset`.

```ts
import { DsHabilitaPreset } from '@eduarda.camilo/design-system/primevue';
app.use(PrimeVue, { theme: { preset: DsHabilitaPreset, options: { darkModeSelector: '[data-theme="dark"]' } } });
```

Para trocar em tempo de execução: `import { usePreset } from '@primeuix/themes'; usePreset(DsHabilitaPreset);`.

### Claro e escuro

O preset define `colorScheme.light` e `colorScheme.dark` a partir de `Light Mode` e `Dark Mode` do Figma. Com `darkModeSelector: '[data-theme="dark"]'`, basta `document.documentElement.dataset.theme = 'dark'` (o mesmo atributo que o `Theme` do DS React usa).

### Ajustar ou estender

O preset é um preset normal do PrimeVue: estenda com `definePreset`.

```ts
import { definePreset } from '@primeuix/themes';
import { DsPreset } from '@eduarda.camilo/design-system/primevue';

const MeuPreset = definePreset(DsPreset, {
  components: { button: { root: { borderRadius: '8px' } } },
});
```

Se o app usar outro preset base, `dsPresetDefinition()` devolve só a definição (`primitive`, `semantic`, `components`) sem o Aura: `definePreset(Lara, dsPresetDefinition())`.

### Usar também os tokens do DS como variáveis CSS

O preset já embute os valores, então isso é opcional. Importe `@eduarda.camilo/design-system/tokens` quando o app tiver CSS próprio que use `var(--Background-Neutral-Neutral-50)`, `var(--Spacing-M)`, etc. Para a variante Habilita, importe depois `@eduarda.camilo/design-system/tema-habilita.css`.

## 4. Fonte

- **Texto: Open Sans** (400, 600, 700): `@fontsource/open-sans`, como no exemplo acima. O preset define `--p-font-family` e aplica a fonte e o tamanho base (16/24) em `.p-component`. Fora dos componentes PrimeVue (por exemplo no `body`), use `font-family: var(--Family-Plain), sans-serif;` (variável de `/tokens`).
- **Ícones: Material Symbols Rounded**, `@material-symbols/font-300/rounded.css` (variável, peso 300, Fill 0: o mesmo do `Icon` do DS React). A fonte tem cerca de 640 kB; ela já vem em woff2 e é carregada uma vez. Se for um problema, gere uma fonte reduzida só com os ícones usados pelo [Material Symbols no Google Fonts](https://fonts.google.com/icons) (parâmetro `icon_names`), mantendo o `font-family: 'Material Symbols Rounded'`.

## 5. Ícones: trocar os PrimeIcons pelos Material Symbols

### 5.1 Três formas de usar

1. **Classes `ms-*`** (recomendada em código novo). Importe `primevue/icons.css` e use onde o PrimeVue pede uma classe de ícone:

   ```vue
   <Button label="Salvar" icon="ms ms-save" />
   <Button icon="ms ms-search" aria-label="Buscar" />
   <Menu :model="[{ label: 'Excluir', icon: 'ms ms-delete' }]" />
   ```

   Cada nome do Material Symbols vira `ms-nome-em-kebab` (`keyboard_arrow_down` → `ms-keyboard-arrow-down`). Existem classes para os ícones da tabela abaixo; para qualquer outro símbolo use a ligadura de texto: `<span class="ms">calendar_month</span>`.

2. **Compatibilidade `pi-*`**, sem mexer no código existente. Remova o CSS do PrimeIcons e importe `primevue/icons-compat.css`: `pi pi-check` passa a desenhar `check` do Material Symbols. Serve para migrar o Habilita aos poucos; depois troque para `ms-*`.

3. **Mapa em JavaScript**: `import { primeIconToMaterialSymbol } from '@eduarda.camilo/design-system/primevue'` dá `primeIconToMaterialSymbol['pi-check'] === 'check'`, útil para uma migração automática (codemod) ou para montar menus.

O tamanho do ícone é `1.5em` (24 px num texto de 16 px, como no DS). Ajuste com `--ds-icon-size`: `<Button icon="ms ms-add" style="--ds-icon-size: 1.25em" />`. Os ícones herdam `currentColor`.

### 5.2 Props de ícone

Qualquer prop que aceite uma classe de ícone funciona com `ms ms-*`: `icon` em `Button`, `Tag`, `Chip`, `SplitButton`, `Message`/`InlineMessage` (`icon`), itens de `Menu`/`Menubar`/`TieredMenu`/`ContextMenu`/`PanelMenu`/`Breadcrumb` (`item.icon`, `home.icon`), `Tree` (`expandedIcon`, `collapsedIcon`, `icon` do nó), `Steps`, `TabMenu`, `Timeline`, `ConfirmDialog` (`icon`) e `confirm.require({ icon: 'ms ms-warning' })`.

### 5.3 Ícones SVG internos

**Os mais visíveis já são trocados pelo preset, via CSS** (a seta do `Select`/`MultiSelect`, o separador do `Breadcrumb`, o "x" do `Dialog` e do `Toast`, o check do `Checkbox` e o selo de severidade do `Toast`), desde que a fonte Material Symbols esteja carregada. Para desligar: `createDsPreset({ icons: false })`. Os demais ícones SVG embutidos continuam sendo trocados pelos slots de cada componente:

Os ícones embutidos do PrimeVue 4 são componentes SVG, não classes. Fora os listados acima, troque-os pelos slots de cada componente:

```vue
<Select v-model="valor" :options="opcoes">
  <template #dropdownicon><span class="ms ms-keyboard-arrow-down" /></template>
  <template #clearicon="{ clearCallback }"><span class="ms ms-close" @click="clearCallback" /></template>
</Select>
<Dialog v-model:visible="aberto" header="Título">
  <template #closeicon><span class="ms ms-close" /></template>
</Dialog>
<Checkbox v-model="marcado" binary>
  <template #icon><span class="ms ms-check" /></template>
</Checkbox>
```

Slots de ícone mais usados (conferidos no PrimeVue 4.5):

| Componente | Slots |
| --- | --- |
| `Select` | `dropdownicon`, `clearicon`, `loadingicon`, `filtericon` |
| `MultiSelect` | `dropdownicon`, `removeicon`/`chipicon`, `filtericon`, `headercheckboxicon`, `itemcheckboxicon`, `loadingicon` |
| `Checkbox` | `icon` |
| `Dialog` | `closeicon`, `maximizeicon` |
| `Toast` | `closeicon`, `messageicon` |
| `Message` | `icon`, `closeicon` |
| `Paginator` | `firstpagelinkicon`, `prevpagelinkicon`, `nextpagelinkicon`, `lastpagelinkicon`, `dropdownicon` |
| `DataTable` | `sorticon`, `filtericon`, `loadingicon`, `rowtogglericon`, `paginatorfirstpagelinkicon` (e demais do paginador), `reorderindicatorupicon`/`reorderindicatordownicon` |
| `Accordion` / `AccordionHeader` | `toggleicon`, `collapseicon`, `expandicon` |
| `TabList` | `previcon`, `nexticon` |
| `Breadcrumb` | `separator` |
| `InputNumber` | `incrementicon`, `decrementicon` |
| `Password` | `maskicon`, `unmaskicon` |
| `DatePicker` | `inputicon`, `previcon`, `nexticon`, `incrementicon`, `decrementicon` |
| `Tree` / `TreeSelect` | `togglericon`, `nodetoggleicon`, `filtericon` |
| `ConfirmDialog` | `icon`, `accepticon`, `rejecticon` |

Se o mesmo slot se repete em muitos lugares, crie um pequeno componente do app (`<AppIcon name="close" />` que renderiza `<span class="ms">close</span>`) e use-o nos slots. Os nomes de slot exatos de cada versão estão na documentação de cada componente em primevue.org.

### 5.4 Tabela de equivalência (PrimeIcons → Material Symbols)

Os nomes de símbolo seguem os que o DS React já usa (`keyboard_arrow_*` para setas, `close`, `check`, `delete`, `warning`, `error`, `info`...). A tabela completa (114 ícones) é `src/primevue/icon-map.json`; os mais usados:

| PrimeIcons | Material Symbols | Classe |
| --- | --- | --- |
| `pi-check` | `check` | `ms-check` |
| `pi-times` | `close` | `ms-close` |
| `pi-times-circle` | `cancel` | `ms-cancel` |
| `pi-check-circle` | `check_circle` | `ms-check-circle` |
| `pi-chevron-down` | `keyboard_arrow_down` | `ms-keyboard-arrow-down` |
| `pi-chevron-up` | `keyboard_arrow_up` | `ms-keyboard-arrow-up` |
| `pi-chevron-left` | `keyboard_arrow_left` | `ms-keyboard-arrow-left` |
| `pi-chevron-right` | `keyboard_arrow_right` | `ms-keyboard-arrow-right` |
| `pi-angle-down` | `keyboard_arrow_down` | `ms-keyboard-arrow-down` |
| `pi-angle-up` | `keyboard_arrow_up` | `ms-keyboard-arrow-up` |
| `pi-angle-left` | `keyboard_arrow_left` | `ms-keyboard-arrow-left` |
| `pi-angle-right` | `keyboard_arrow_right` | `ms-keyboard-arrow-right` |
| `pi-angle-double-left` | `keyboard_double_arrow_left` | `ms-keyboard-double-arrow-left` |
| `pi-angle-double-right` | `keyboard_double_arrow_right` | `ms-keyboard-double-arrow-right` |
| `pi-search` | `search` | `ms-search` |
| `pi-filter` | `filter_list` | `ms-filter-list` |
| `pi-trash` | `delete` | `ms-delete` |
| `pi-pencil` | `edit` | `ms-edit` |
| `pi-plus` | `add` | `ms-add` |
| `pi-minus` | `remove` | `ms-remove` |
| `pi-info-circle` | `info` | `ms-info` |
| `pi-exclamation-triangle` | `warning` | `ms-warning` |
| `pi-exclamation-circle` | `error` | `ms-error` |
| `pi-question-circle` | `help` | `ms-help` |
| `pi-eye` | `visibility` | `ms-visibility` |
| `pi-eye-slash` | `visibility_off` | `ms-visibility-off` |
| `pi-calendar` | `calendar_month` | `ms-calendar-month` |
| `pi-clock` | `schedule` | `ms-schedule` |
| `pi-user` | `person` | `ms-person` |
| `pi-users` | `group` | `ms-group` |
| `pi-cog` | `settings` | `ms-settings` |
| `pi-bars` | `menu` | `ms-menu` |
| `pi-ellipsis-v` | `more_vert` | `ms-more-vert` |
| `pi-ellipsis-h` | `more_horiz` | `ms-more-horiz` |
| `pi-home` | `home` | `ms-home` |
| `pi-upload` | `upload` | `ms-upload` |
| `pi-download` | `download` | `ms-download` |
| `pi-file` | `description` | `ms-description` |
| `pi-copy` | `content_copy` | `ms-content-copy` |
| `pi-save` | `save` | `ms-save` |
| `pi-refresh` | `refresh` | `ms-refresh` |
| `pi-sort-alt` | `swap_vert` | `ms-swap-vert` |
| `pi-sort-amount-up` | `arrow_upward` | `ms-arrow-upward` |
| `pi-sort-amount-down` | `arrow_downward` | `ms-arrow-downward` |
| `pi-arrow-left` | `arrow_back` | `ms-arrow-back` |
| `pi-arrow-right` | `arrow_forward` | `ms-arrow-forward` |
| `pi-arrow-up` | `arrow_upward` | `ms-arrow-upward` |
| `pi-arrow-down` | `arrow_downward` | `ms-arrow-downward` |
| `pi-external-link` | `open_in_new` | `ms-open-in-new` |
| `pi-link` | `link` | `ms-link` |
| `pi-bell` | `notifications` | `ms-notifications` |
| `pi-envelope` | `mail` | `ms-mail` |
| `pi-lock` | `lock` | `ms-lock` |
| `pi-sign-in` | `login` | `ms-login` |
| `pi-sign-out` | `logout` | `ms-logout` |
| `pi-spinner` | `progress_activity` | `ms-progress-activity` |

Observações: `pi-info` e `pi-info-circle` usam o mesmo `info` (o ícone do DS). `pi-exclamation-triangle` → `warning` (triângulo) e `pi-exclamation-circle` → `error` (círculo), como no DS. `pi-spinner` → `progress_activity`; `pi-spin` gira o ícone (incluído no `icons-compat.css`). Para a versão preenchida (Fill 1) de um ícone, use `style="font-variation-settings: 'FILL' 1"`.

## 6. O que o preset mapeia

| Camada do PrimeVue | De onde vem no DS |
| --- | --- |
| `primitive.borderRadius` | `Corner-*` (`xs` 2px, `sm` 4px, `md` 8px, `lg` 12px, `xl` 16px) |
| `primitive` (paletas) | `Color-Primitives`: Sucess → `green`/`emerald`, Warning → `orange`/`amber`/`yellow`, Danger → `red`/`rose`, Info → `blue`/`sky`, Neutral → `slate`/`gray`/`zinc`/`neutral`/`stone`; `secondary` é novo. Assim os componentes do Aura que usam essas paletas já saem nas cores do DS |
| `semantic.primary` | `Color-Primitives-Primary` (ou o do Habilita) 50–950; `primary.color/hover/active` = `Background-Primary-Primary-700/600/800` |
| `semantic.colorScheme.light/dark` | `Light Mode` / `Dark Mode`: `surface`, `text`, `content`, `formField` (fundo, borda, foco, inválido), `overlay`, `list`, `navigation`, `highlight`, `mask` |
| `semantic.focusRing` | 2px sólido `Stroke-Primary-Primary-600`, offset 2px (igual ao `:focus-visible` do DS) |
| tipografia, espaçamento e raios dos campos | `Spacing-*`, `Corner-*`, `Body-*`, `Title-*`, `Weight-*` |
| `components` | `button`, `inputtext`, `select`, `checkbox`, `toggleswitch`, `breadcrumb`, `toast`, `dialog`, `confirmdialog`, `datatable`, `tabs`, `tooltip`, `tag`. Valores de tokens do PrimeVue sempre que existe token; o que o PrimeVue não expõe (altura fixa, sombra interna do outline, raio por tamanho, selo e degradê do Toast) vai em CSS gerado dos mesmos tokens (`css` de cada componente). Os demais componentes herdam do Aura + `semantic` |

## 7. Toast com degradê e Holographic Gradients

**Toast.** O Snackbar do DS tem um selo circular colorido por severidade e um degradê radial de fundo. O preset reproduz os dois no `Toast` do PrimeVue (selo `info`/`check_circle`/`warning`/`cancel`, degradê de 462 px a 12% de opacidade). As cores vêm de tokens próprios (`--p-ds-severity-*-icon` e `-tint`), claro e escuro.

**Holographic Gradients.** É um fundo, não um componente do PrimeVue: importe o CSS e use o mesmo HTML do componente React.

```ts
import '@eduarda.camilo/design-system/primevue/holographic.css';
```

```vue
<div class="holo holo--notebook">
  <div v-for="scene in 4" :key="scene" :class="`holo__scene holo__scene--${scene}`" aria-hidden="true">
    <span v-for="n in 6" :key="n" :class="`holo__blob holo__blob--${n}`" />
  </div>
  <div class="holo__content"><!-- conteúdo da página --></div>
</div>
```

Classes: `holo--notebook | holo--tablet | holo--mobile | holo--mobile-360` (sem classe = desktop), `holo--static` (sem animação) e `holo--soft` (Overlay 100). As cores seguem a variante do preset: **padrão = Secondary Overlay 300** (100 no `soft`) e **Habilita = Overlay Info 300** (100 no `soft`), mais Primary Overlay 300/100 nas manchas primárias. O fundo usa a superfície do tema (`--p-content-background`).

## 8. Componentes do DS sem equivalente direto no PrimeVue

Levantamento pelos nomes e papéis dos componentes em `src/components/`. Classificação:

**Sem equivalente (precisam ser construídos no app Vue, usando os tokens/CSS do DS como referência):** `AreaIcon`, `BottomBar`, `Chat`, `Cropper`, `EmptyState`, `Footer`, `GuidedTour`, `Header`, `HighlightTermTooltip`, `HolographicGradients`, `Logo`, `SectionHeader`, `SliderDots`, `Support`, `Widget`, `DataViz` (o `Chart` do PrimeVue é um wrapper do Chart.js, não cobre os gráficos do DS).

**Equivalente parcial ou por composição (o PrimeVue cobre a base, o resto é composição do app):** `Field` (rótulo + campo + mensagem: `FloatLabel`/`IftaLabel` + `Message`), `Search` (`IconField` + `InputText` ou `AutoComplete`), `Filter` (`SelectButton`/`MultiSelect` + `Chip`), `ListSectionItem` e `Sidebar` (`Menu`, `PanelMenu`, `Drawer`), `OutlineItem` (`Tree`/`PanelMenu`), `NumberButton` (`InputNumber` com botões), `Collapse` (`Panel`/`Accordion`), `CircularProgress` (`ProgressSpinner`/`Knob`), `RichTextEditor` (`Editor`, baseado em Quill), `UploadFile` (`FileUpload`), `FeedbackAlert` e `AlertBox` (`Message`/`InlineMessage`).

**Equivalente direto (só o tema):** `Avatar`, `Badge`, `Breadcrumbs` (`Breadcrumb`), `Button`/`ActionIcon`/`IconButton` (`Button`), `Calendar`/`DatePicker`/`TimePicker` (`DatePicker`), `Card`, `Checkbox`/`Radio` (`Checkbox`/`RadioButton`), `Modal` (`Dialog`), `Pagination` (`Paginator`), `PasswordInput` (`Password`), `ProgressBar`, `ScrollArea` (`ScrollPanel`), `Segmented` (`SelectButton`), `Select`, `Skeleton`, `Slider`, `Snackbar` (`Toast`), `Stepper`, `Table` (`DataTable`), `Tabs`, `Tag` (`Tag`/`Chip`), `TextArea` (`Textarea`), `TextInput` (`InputText`), `Toggle` (`ToggleSwitch`), `Tooltip`.

A fidelidade visual dos equivalentes é do tema (cores, tipografia, raios, estados). Layout interno, tamanhos fixos e animações específicas do DS podem exigir ajustes por componente (`pt` ou CSS do app).

## 9. Paridade com o DS React e o que não dá para igualar

`npm run test:parity` abre o DS React (`tests/parity/react`) e o app PrimeVue com o preset (`examples/vue-consumer/parity.html`) lado a lado em Chromium e compara estilos computados (altura, raio, padding, borda, fonte, tamanho, peso, linha, cor, fundo, sombra) de Button (lg/md/sm/xs, outline, subtle, desabilitado), InputText e Select (lg/md/sm, erro), Checkbox, Toggle, Tag, Breadcrumb, Tabs, Dialog × Modal, Toast × Snackbar (selo e degradê), DataTable × Table e Holographic Gradients, em 4 cenários: claro, escuro, Habilita claro e Habilita escuro. A lista de pares está em `tests/parity/pairs.mjs`. **Qualquer divergência falha a CI**; divergências aceitas têm que entrar em `tests/parity/known-divergences.mjs` com o motivo (hoje está vazio). Capturas lado a lado ficam em `artifacts/parity-*.png`.

O que **não** dá para igualar (ou não é medido):

- **Só o estado de repouso é medido.** Hover, foco, ativo e desabilitado dos campos não são comparados (o botão desabilitado é). Os valores de hover/ativo vêm dos mesmos tokens, mas não há teste.
- **Estrutura diferente, mesmo visual.** O DS desenha o contorno do outline, a divisória da tabela e o indicador da aba com sombra interna; o PrimeVue usa borda e um elemento de barra. O teste compara cor e espessura resultantes, não a técnica. O PrimeVue anima a barra da aba; o DS não.
- **Tamanho `xs`.** O PrimeVue só tem `small` e `large`. O Button `xs` existe como classe `p-button-xs`; InputText e Select `xs` não foram criados.
- **Dialog sem descrição.** O Modal do DS tem título e descrição no cabeçalho; o `Dialog` do PrimeVue só tem título (descrição fica a cargo do conteúdo/slot `header`). O foco inicial do PrimeVue vai para o botão de fechar e mostra o anel de foco (o DS foca o próprio modal).
- **Ação do Snackbar.** O "Text Button" do Snackbar não existe no Toast do PrimeVue (use o slot `message`).
- **DataTable × Table.** O Table do DS não tem cabeçalho nem ordenação; o `DataTable` tem. Só linhas e células são comparadas.
- **Ícones.** Os trocados por CSS são os listados na seção 5.3; os demais dependem de slots. Se a fonte Material Symbols não carregar, o texto da ligadura aparece no lugar do ícone (use `icons: false` se o app não carregar a fonte).
- **Passos de cor ausentes no Figma** (ex.: `950` em Sucess, Warning, Danger e Info) são derivados por interpolação/escurecimento só para completar a escala do PrimeVue; os valores do Figma nunca são alterados.
- **Só PrimeVue 4 em modo estilizado.** Em modo `unstyled` o preset não tem efeito. A entrada `/primevue` é só ESM.
- **Componentes não cobertos pelo teste** herdam do Aura + `semantic` e não têm garantia de paridade (veja a lista da seção 8).

## 10. Como os arquivos são gerados

```
variables/*.tokens.json   (export do Figma: fonte única)
   └─ build-tokens.js (Style Dictionary)       → dist/css, dist/json, dist/scss
        └─ scripts/build-token-entries.mjs      → dist/css/tokens.css, dist/json/tokens.json,
        │                                         src/primevue/tokens.generated.json
        ├─ scripts/build-primevue-icons.mjs     → dist/css/primevue-icons*.css  (de src/primevue/icon-map.json)
        └─ scripts/build-primevue-effects.mjs   → dist/css/primevue-holographic.css (de components/HolographicGradients)
src/primevue/preset.ts + tokens.generated.json → lib/primevue.js (vite.primevue.config.ts)
```

`npm run build:tokens` roda tudo isso. `src/primevue/tokens.generated.json` é versionado e a CI falha se estiver desatualizado. Testes: `npm run test:parity` (DS React × PrimeVue), `npm run test:package:primevue` (exports, tokens, preset, mapa de ícones) e `npm run test:package:vue` (app Vue + PrimeVue em `examples/vue-consumer`, instalado do `.tgz`, com capturas em `artifacts/`).
