# Action Icon: entrega inicial (Forja → Prisma)

Visual **não aprovado**. Tags e demais componentes não iniciados. Button (`.btn`, `.btn__label`, `.btn__icon`), Alert Box, Badges e baselines não editados.

## Referências e inventário
- Light `5608:827` (80 nós, filho `add` 18234:13791), Dark `26219:10497` (80 nós): Filled/Outline/Subtle/Light/IA × LG/MD/SM/XS × Default/Hover/Click/Disable. Sem anomalia de nomes.
- `docs/action-icon/figma-variants-raw.json` (160 linhas: id, x/y/w/h, variante/tamanho/estado). Capturas: `docs/action-icon/figma/5608-827-light.png`, `docs/action-icon/figma/26219-10497-dark.png`.
- Bindings/geometria lidos pelo Plugin API (`use_figma`, somente leitura) e `get_variable_defs` dos dois conjuntos; resumo abaixo.

## O que o Figma define (Light / Dark)
- Geometria: LG 56 raio 12, ícone 24 (xy 16); MD 48 raio 12, ícone 20 (xy 14); SM 40 raio 8, ícone 18 (xy 11); XS 32 raio 8, ícone 16 (xy 8). O Vector pintado mede 13/10,833/9,75/8,667 (54,1667% do slot). Stroke 1,5 inside em Outline (todos os tamanhos); IA 1,5 em LG e 1 nos demais.
- Filled: bg Primary 700/600/800, Disable Overlay 300; ícone Icon/Neutral/Light.
- Outline: stroke Primary 700/600/800, Disable **Stroke/Neutral/Neutral 700**; fill Overlay 50 (Hover) / 100 (Click); ícone Icon/Primary 700/600/800, Disable **Icon/Neutral/Neutral 700** (Dark: #cbd4d6).
- Subtle: fill Overlay 50/100; ícone Icon/Primary 700, Hover 600 (**LG fica 700**), Click 800, Disable Icon/Neutral 700.
- Light: bg Neutral Overlay 900; ícone Icon/Primary 700; Hover/Click bg Primary 600/800 com ícone Icon/Neutral/Light; Disable overlay 300 com ícone Light.
- IA: mesmo gradiente de 6 stops do Button (stroke e ícone); Hover radial a **30%** (Button é 20%); Click linear 10%; Disable 4 stops. (Dark = Light nos stops.)

## Defeitos concretos corrigidos (`components/Button/Button.css`, bloco Action Icon)
1. Ícone em MD e SM usava 24px; agora 20 e 18 (LG 24, XS 16), centralizado.
2. Glifo era um path Material próprio (traço de 2/24); agora os SVGs oficiais por tamanho do Button (`assets/add-*.svg`) por máscara, via `Button.icons.css` (gerador `scripts/build-button-icons.cjs` ganhou 4 linhas; os bytes e os seletores `.btn` não mudaram).
3. Disabled de Outline/Subtle usava Neutral 500; o Figma usa Neutral 700 (Light #475157, Dark #cbd4d6).
4. Hover/Click de Outline e Subtle mantinham a cor de ícone fixa; agora Icon/Primary 600/800 (Dark = #ffffff). LG Subtle Hover permanece 700, e Click 800 foi garantido por regra de maior especificidade (pressionar = hover + active).
5. IA não existia no CSS nem nos exemplos; adicionado com Hover radial 30%, Click linear 10%, Disable 4 stops, stroke 1,5 LG / 1 demais.
6. Stroke de Outline passou de `border: 1.5px` (arredondado para 1px em DPR 1) para `box-shadow` inset 1,5px.
7. Tamanhos: `width/height/raio/padding` por tokens Spacing e Corner; antes o ícone SM era 24 e o MD 24 dentro de caixa de 20.
Sem token novo: todos já existem em `dist/css` (Icon-Neutral-Neutral-700, Stroke-Neutral-Neutral-700, Icon-Primary-Primary-600/800 etc.). Nenhum problema global de token/fonte encontrado.

## Reuso
- Gradientes e fills IA: as variáveis `--btn-ia-gradient`, `--btn-ia-fill`, `--btn-ia-sw` e `--btn-ia-hover-opacity` agora vêm de uma regra compartilhada `.btn--ia, .btn-icon--ia` (e as regras de Click/Disable/stroke LG ganharam o seletor de Action Icon); valores do Button inalterados (testes IA do Button passam).
- Estados para exemplos: `.is-hover`/`.is-active` (mesma regra de `:hover`/`:active`).
- `<svg>` inline em consumidores (Badges) continua herdando cor e tamanho; MD passa de 24 para 20 e SM de 24 para 18, como no Figma.

## Exemplos (`components/Button/Button.html`, seção Action Icon)
80 botões (5 variantes × 4 tamanhos × 4 estados), reutilizando `.size-row`/`.button-row`/`.button-cell`. Substituem os 20 exemplos antigos (sem IA, sem XS por variante).

## Verificação
- Comparação Figma × código, 160 casos (80 Light + 80 Dark), mesma variante/tamanho/estado/tema, escala 1: `docs/action-icon/compare/results.json`, `results.md`, `strips/{light,dark}/*.png` (Figma | código | diff). Script existente `scripts/figma-compare-button.cjs --component action-icon` (parâmetro novo; sem script novo).
- Dimensões: 160/160 idênticas ao Figma. Pixels fora da tolerância (>24/255): Light 0,64%, Dark 0,46%; por variante (Light/Dark): Filled 0,0/0,0; Subtle 0,0/0,0; Light 0,0/0,1; Outline 0,5/0,1; **IA 2,6/2,0** (pior: IA LG, ~7%, diferença na borda do stroke: o stroke do código parece um pouco mais fino/claro que o do Figma; amostra `strips/light/IA_LG_Default_Off_21618-3380.png`).
- Testes executados (pertinentes): `tests/button-theme-values.spec.cjs` (novo bloco Action Icon: 64 combinações por tema com bg, cor do ícone, stroke e geometria; Button/tracking já existentes), `button-bindings`, `button-ia-light-states` (teste de contagem de exemplos adaptado a "exemplos do Button"), `verifier-behavior`: todos passam (18). Não rodei a suíte geral nem a propagação.
- Falha esperada: `tests/button.spec.cjs` "captura visual - Action Icons" (baseline antiga, não atualizada): esperado 1216×739, atual 1216×3102, 57.981 px diferentes (a seção agora tem 80 exemplos). Imagens: `tests/button.spec.cjs-snapshots/button-action-icons-light-chromium-win32.png` e `test-results/button-Button-Component-Li-c0518-ptura-visual---Action-Icons-chromium/button-action-icons-light-{actual,diff}.png`.

## Status
- **Implementado:** 5 variantes × 4 tamanhos × 4 estados, Light e Dark, com SVG oficial.
- **Tokens:** cores de ícone, stroke e fill conferidas por valor nos dois temas (testes); bindings por nome conferidos contra o Plugin API para os padrões lidos, sem teste automatizado de nome por variante.
- **Visual:** comparação numérica feita; não aprovada. IA LG com diferença na borda.
- **Integração:** Badges (usa `.btn-icon` com `<svg>`): tamanho do ícone muda (MD 20, SM 18); sem captura de Badges.
- **Pendente:** baseline de Action Icons obsoleta; revisão do contorno IA LG; conferência visual do Badges; Dark do stroke Outline Click/Hover só por valor.