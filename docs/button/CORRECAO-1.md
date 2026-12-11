# Correção 1 (B1, B2, B3): status para revisão

Visual **não aprovado**; Button **não** declarado completo. Baselines, Action Icon e Alert Box intactos.

## B1: IA (reproduzido; visual a revisar)
Fontes: `audit-ia-gradients.json`, `audit-figma-patterns.json` (pasta Prisma).
- Gradiente de stroke e texto: `linear-gradient(to bottom left, ...)`. A matriz do Figma (-0,504; 0,504) vai do canto superior direito (0%) ao inferior esquerdo (100%); a CSS anterior usava 135deg (superior esquerdo → inferior direito), direção errada. Stops: Secondary 700 0%, Secondary 600 5%, Primary 600 54,17%, Primary 500 71,67%, Primary 400 88,67%, Primary 300 100%.
- Stroke: 1,5px em LG e 1px em MD/SM/XS (patterns: n=3 com 1,5 = LG; n=9 com 1 = MD/SM/XS).
- Hover: fill radial (`closest-side` no centro) de Overlay/Primary/500 → Overlay/Warning/50 a 20% de opacidade (cores com alpha 0,5 e 0,05 x 0,2; confere com tokens de overlay).
- Click: fill linear `to bottom left` Secondary 100 (0), Secondary 400 (34%), Neutral 300 (58%), Primary 300 (82%) a 10%.
- Disable: stroke, texto e ícone com esse mesmo gradiente de 4 stops, sem fill.
- Ícone IA usa o gradiente do estado (a mesma matriz).
- Comparação (480 refeita): IA Light 13,9% → 4,8% de pixels fora da tolerância; IA Dark 13,7% → 3,9%. Por estado: Default 4,5; Hover 4,4; Click 4,2; Disable 4,1. Outras variantes inalteradas (Filled 4,8/5,8; Outline 6,0/6,8; Subtle 4,8/5,9; Light 4,6/6,0). Dimensões 480/480 a ≤1px.
- Capturas: `docs/button/compare/strips/{light,dark}/IA_*.png`; resultados `docs/button/compare/results.json` e `.md`; anterior em `%TEMP%\results-before-corr1.json`.
- Limitações (não resolvidas): (a) o gradiente do texto cobre a área de conteúdo do botão; no Figma cobre só a caixa do texto, então em Left/Right com ícone a distribuição das cores no texto difere um pouco. Corrigir exigiria um elemento para o texto (mudança de markup); não fiz. (b) Stops dos gradientes de Dark foram assumidos iguais aos do Light: o arquivo de auditoria só traz MD Off de um conjunto; os padrões indicam o mesmo tipo de fill nos dois. (c) Fill do ícone IA: assumido o mesmo gradiente do texto; o arquivo não traz o fill do ícone. (d) Hover radial: o raio/centro vem da matriz [[0,1,0],[-1,0,1]] (centro 50%/50%, semi-eixos = metade da largura/altura); conferido só visualmente nas tiras.

## B2: Light, binding de texto original
`Button.css`, bloco Light:
- Default: `--Text-Primary-Primary-700`.
- Hover e Disable: MD/SM/XS → `--Background-Neutral-Light`; LG → `--Text-Neutral-Light` (regra `.btn--light.btn--lg`).
- Click: todos → `--Text-Neutral-Light`.
Valores seguem #FFFFFF nos dois temas (os tokens têm o mesmo valor), então a aparência não muda; o que muda é o vínculo. Teste: `tests/button-ia-light-states.spec.cjs` (lê a regra por nome de token).

## B3: 16 exemplos inline de `Button.html`
- Os 16 `<button ... style="...">` (Filled LG/MD/SM/XS, Outline, Subtle, Light e IA SM; Hover e Active) agora usam `class="... is-hover"` ou `is-active`.
- `Button.css` ganhou seletor alternativo `.is-hover`/`.is-active` na MESMA declaração de `:hover`/`:active` (11 regras de `.btn--*`); não há aparência duplicada e nenhum framework novo. Os estados reais continuam por pseudo-classe.
- Removidos os helpers vazios `.demo-hover:hover`/`.demo-active:active` e a classe `demo-hover`.
- Os exemplos de Outline/Subtle passaram a mostrar também a cor do texto de Hover/Click (que o inline antigo não mostrava). IA Hover/Active passou a mostrar o fill do Figma, não mais um fundo sólido. Teste: `.is-hover`/`.is-active` têm o mesmo computed de `:hover`/`:active` (forçado por CDP) para as 5 variantes; nenhum `<button class="btn ...">` com `style=`.

## Tracking
`variables/Typescale/Baseline.tokens.json`: adicionado `com.figma.scopes: ["LETTER_SPACING"]` aos 4 tokens (conforme `audit-tracking-metadata.json`; `codeSyntax` vazio e sem alias, nada inventado). `npm run build:tokens` rodado; `dist/` não mudou.

## Testes desta rodada (35 de 35 passam)
Executados: `button-theme-values`, `button-bindings`, `button-ia-light-states` (novo, 5), `verifier-behavior`, `theme-values`, `alertbox-integration`, `visual-comparison`. Resultado: `docs/button/tests/correcao-1-results.json`.
Não executados, conforme pedido: `propagation-real` (já aceito) e as baselines antigas de `button.spec` (7 falhas conhecidas, intactas).