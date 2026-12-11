# Button completo: entrega 1 para revisão (Forja → Prisma)

Data: 04/12/2026. Rodada de correção: 0. Fidelidade visual **não aprovada**; este pacote só mede e documenta diferenças.
Alert Box e demais componentes: não implementados.

## 1. Inventário e referências
- `docs/button/inventory.md` (regras, anomalia normalizada, mapeamento) e `docs/button/inventory.json` (240 linhas: ids Light/Dark, seletor, métricas).
- `docs/button/figma-variants-raw.json`: 480 nós (240 por conjunto) com id, nome original, x/y/w/h, propriedades originais e normalizadas.
- `docs/button/figma-variable-defs-light.json` e `...-dark.json`: tokens resolvidos pelo Figma (subconjunto do Button).
- Capturas Figma (escala 1, 3425x1401): `docs/button/figma/5608-389-light-full.png`, `docs/button/figma/26219-9795-dark-full.png`.
- Conjuntos: 5608:389 = **Light**, 26219:9795 = **Dark** (evidência: `text.primary700` #bf340f x #ffffff; `neutralOverlay900` #ffffffe5 x #22272ae5). Nomes e dimensões das 240 variantes são idênticos nos dois.
- Variantes: Filled, Outline, Subtle, Light, IA × LG, MD, SM, XS × Default, Hover, Click, Disable × Off, Left, Right = 240 por conjunto (lido do metadata).
- Anomalia: `15009:33147` e `26219:10222` chegam como `State=Click, Position Icon=Disable`. Original preservado; normalizados para `State=Disable, Position Icon=Off` (fill = Primary overlay 300; sem isso faltaria Filled XS Disable Off e haveria Click duplicado).
- Medidas por tamanho (Figma): LG 167/199×56, ícone 24, gap 8; MD 139/167×48, ícone 20, gap 8; SM 112/138×40, ícone 18, gap 8; XS 93/113×32, ícone 16, gap 4.

## 2. Mudanças (somente Button, tokens e testes)
`components/Button/Button.css`
- `min-height` → `height` fixa (56/48/40/32), como no Figma. Antes LG saía com 60px e XS com 34px.
- Ícone por tamanho 24/20/18/16 (antes 24/24/20/16). Máscara CSS a partir do SVG oficial de cada tamanho; IA usa o mesmo gradiente do texto.
- Outline: stroke interno por `box-shadow: inset 0 0 0 1.5px var(--btn-stroke)` em vez de `border`. Em DPR 1 o Chromium arredonda `border: 1.5px` para 1px e o botão perdia 1px de largura. A cor do stroke segue `--Stroke-Primary-*` e `--Stroke-Neutral-*`. Action Icon mantém `border`.
- `letter-spacing` com `--Body-{Large|Medium|Small|Extra-Small}-Tracking`.
- `@import "Button.icons.css"`.

`components/Button/assets/add-{lg,md,sm,xs}.svg`: SVGs oficiais baixados com `curl -L` (bytes intactos; hashes iguais aos de `docs/button/assets/`). `components/Button/Button.icons.css` é gerado por `scripts/build-button-icons.cjs` (data URI base64 dos arquivos oficiais). Motivo: `mask-image: url(arquivo.svg)` não renderiza em `file://` (testado: ícone sumiu). Sem URL temporária no runtime.

`components/Button/Button.html`: os 2 callsites de Button com texto+ícone agora usam `<span class="btn__icon" aria-hidden="true"></span>` (slots LG/MD/SM/XS vêm do CSS). Os 20 SVGs de Action Icon ficaram como estavam (inclusive o path antigo); seletores `.btn-icon*` intocados.

`variables/Typescale/Baseline.tokens.json`: acrescentados `Body Large/Medium/Small/Extra Small → Tracking = 0` com os IDs `3750:84/:91/:98/:105`. Antes não existiam no DTCG. Sem `scopes`, `aliasData` e `codeSyntax`, porque a auditoria só entrega o valor resolvido. `npm run build:tokens` regenerou `dist/` (agora `--Body-Large-Tracking: 0px` etc.).

`scripts/verify-button-tokens.js`: altura por `height`; stroke do Outline por `box-shadow`. O status já falhava com `tokens.incorrect`; agora há teste que prova.

Backups dos arquivos antes da edição: `%TEMP%\Button.css.before-forja` e `%TEMP%\Baseline.tokens.json.before-forja`.

## 3. Comparação Figma × código: 480 variantes
Script: `scripts/figma-compare-button.cjs`. Saídas: `docs/button/compare/results.json`, `results.md` (ordenado por diferença) e `compare/strips/{light,dark}/*.png` (Figma | código | diff).
- Mesma variante, texto "Text Button", largura/altura do nó Figma, tema, escala 1, fundo amostrado do próprio canvas Figma. Hover/Click forçados por `CSS.forcePseudoState`; transições desligadas só no harness.
- Fonte: Open Sans 600 carregada (`document.fonts.check` verdadeiro; o script aborta se não carregar). Carregada do Google Fonts, exige rede.
- Dimensões: 480/480 dentro de 1px de largura e 0,5px de altura; 240/480 idênticas após arredondar. As demais diferem entre 0,3 e 1px na largura (métrica de texto do navegador). Antes das correções: 32/240 por tema.
- Pixels fora da tolerância (>24/255 por pixel): Light 6,8% em média, Dark 7,7%. Por variante (Light/Dark, média): Filled 4,8/5,8; Outline 6,0/6,8; Subtle 4,8/5,9; Light 4,6/6,0; **IA 13,9/13,7**. Por tamanho: LG 5,2, MD 5,3, SM 6,6, XS 11,9. Piores casos: IA XS (21%).
- A diferença de Filled/Subtle/Light/Outline vem principalmente da rasterização do texto (Figma × Chromium), visível nos diffs; XS pesa mais porque o texto ocupa mais área. Não verifiquei pixel a pixel que nada além do texto difere. **Não declaro aprovação visual.**

## 4. Testes (Playwright, `npx playwright test`): 55 testes, 48 passam, 7 falham
Falhas, todas baselines antigas em `tests/button.spec.cjs-snapshots/` (intactas, não atualizadas): captura visual de Comparação de Tamanhos, Filled, Outline, Subtle, Light, IA e Comparação de Tamanhos Dark. Falham porque a geometria mudou (por exemplo seção 205px → 201px). Elas nunca foram aprovadas contra o Figma.
Resultados por teste: `docs/button/tests/playwright-results.json`.
- `tests/button-theme-values.spec.cjs` (novo): 32 células (Filled/Outline/Subtle/Light × 4 estados × 2 temas) com bg, cor e stroke esperados, vindos do `get_variable_defs`; mais tracking. IA fora (coberta pela comparação visual).
- `tests/button-bindings.spec.cjs` (novo): sem cor literal em `Button.css`; todo `var(--token)` existe em `dist/css`; bytes dos SVGs oficiais = data URI = arquivos baixados; callsites sem SVG inline. Prova existência do token por nome, **não** que cada propriedade usa exatamente o token do Figma.
- `tests/propagation-real.spec.cjs`: agora trabalha numa cópia temporária de `components/` e `dist/`; o `Button.css` real não é escrito (corrida com `fullyParallel` eliminada). Não rodei esse teste em paralelo à edição.
- `tests/verifier-behavior.spec.cjs`: sem `!important` (estilo inline com `transition:none`); PASS incondicional; teste "conceitual" removido. Descoberta: sem desligar a transição de 0,2s o computed ainda mostra a cor antiga.
- `tests/alertbox-integration.spec.cjs`: removido o teste com `!important` (coberto pela propagação) e o teste escuro agora exige `rgb(191, 52, 15)` / `rgb(255, 255, 255)` (Filled) e `rgba(0, 0, 0, 0)` / `rgb(255, 255, 255)` (Subtle). Só testes; nenhum código do Alert Box.
- `tests/button.spec.cjs`: leitura de altura por `height`.
- Execução de `audit-runtime.cjs` por Forja (**não independente**): `.maestri/roles/8ba148dc-b23b-42c1-806b-a219c72447be/audit-runtime-result.json`, `audit-runtime-light.png`, `audit-runtime-dark.png`. Sem erros de página; 59 botões, 2 ícones por tema.

## 5. Bindings: equivalências (não identidade)
- Texto Light MD/SM/XS em Hover/Click liga a `Background/Neutral/Light` no Figma; LG liga a `Text/Neutral/Light` (`audit-figma-patterns.json`). O código usa `--Text-Neutral-Light` em todos. Mesmo valor (#ffffff), binding diferente. Não alterei; precisa de decisão.
- Texto/ícone Outline/Subtle em Hover/Click: Figma usa tokens distintos (por ex. `5990:682/:683`); o código mantém `--Text-Primary-Primary-700` nos três estados. Valor igual em Light (#bf340f vs #e84910 divergem de fato em Hover/Click no Figma Light: `text.primary600/800`). **Possível divergência real em Light**; a comparação visual mostra o texto, mas não testei a cor do texto de Outline Hover/Click contra `text.primary600/800`.
- Stroke do Outline: Figma 1,5 (confere); IA: peso 1 na maioria dos nós e 1,5 em outros (`audit-figma-patterns.json`); o código usa 1,5 no IA.

## 6. Limitações e pendências
1. **IA não está fiel.** `audit-ia-gradients.json` mostra stroke em gradiente linear (6 stops; Disable com 4), sem fill no Default e com fill em Hover/Click. O código usa `linear-gradient(135deg)` no elemento, `padding:1.5px` e Disable em cinza sólido; a geometria do gradiente (matriz do Figma), o peso e os fills de Hover/Click não foram reproduzidos.
2. Action Icon Outline/Subtle têm o mesmo padrão de texto/ícone Hover/Click; fora do escopo, não alterado.
3. Estados Hover/Click da página `Button.html` usam `style="background-color: var(--...)"` inline, que não é estado real. Não alterei.
4. Alert Box: `.btn` passou de `min-height` a `height` fixa; efeito nos consumidores (Alert Box usa SM/MD) não foi revisado visualmente.
5. Ícone: `Button.icons.css` é arquivo gerado; alterar um SVG exige `node scripts/build-button-icons.cjs` (o teste de bindings falha se esquecerem).
6. Skill `figma-design-to-code` não está instalada no meu ambiente; segui o conteúdo recebido por você (SVG oficial local por tamanho, sem recriar paths, sem URL temporária).
7. Tokens de tracking foram completados por valor; falta confirmar `scopes/aliasData/codeSyntax` no Figma.
8. Comparação usa fonte do Google Fonts (rede) e Chromium do Playwright 1.65.2; Figma rasteriza texto de outro modo.
