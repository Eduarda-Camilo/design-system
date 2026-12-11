# Correção 2 (somente B1): gradiente do texto IA isolado na caixa do texto

Visual **não aprovado**. Stroke, fills, Light, estados, Action Icon, Alert Box e baselines não foram alterados.

## Mudança
- Markup IA: `<button class="btn btn--ia ..."><span class="btn__label">Text Button</span></button>` (8 callsites IA de `components/Button/Button.html`: 4 estados SM e 4 tamanhos).
- `Button.css`: o gradiente do texto saiu do botão e foi para `.btn--ia .btn__label` (`display:inline-block`, `background-clip:text`, mesmo `--btn-ia-gradient`). O botão mantém só o fill do estado e o `-webkit-text-fill-color: transparent` (herdado pelo label). A caixa do gradiente agora é a do texto, sem ícone nem gap.
- Harness existente (`scripts/figma-compare-button.cjs`): texto IA em `.btn__label`.
- Asserts existentes afetados (`tests/button-ia-light-states.spec.cjs`): botão de teste com label; `background-clip: text` e gradiente `to bottom left` lidos no label. Nenhum teste novo.

## Evidência (480 refeita; arquivos Figma reutilizados)
- IA, pixels fora da tolerância: Light 4,75% → 4,40%; Dark 3,89% → 3,54%.
- Por posição do ícone: Off 4,32 → 4,31 (sem mudança, como esperado); Left 3,97 → 3,71; Right 4,67 → 3,89.
- Nenhuma métrica de Filled, Outline, Subtle ou Light mudou (0 divergências entre antes/depois). Dimensões: 480/480 a ≤1px.
- Tiras: `docs/button/compare/strips/light/IA_MD_Default_Left_21512-2778.png` e `IA_MD_Default_Right_21512-2790.png` (Figma | código | diff); gradiente do texto agora cobre só o texto. Resultados: `docs/button/compare/results.json` e `.md`; anterior: `%TEMP%\results-before-corr2.json`.
- Testes executados: `button-ia-light-states` e `button-bindings` (9 de 9 passam). Propagação, temas e baselines não reexecutados.

## Sobre `correcao-1-results.json`
Não tinha sido gravado (a variável da rodada estava vazia). Gerei `docs/button/tests/correcao-1-results.json` a partir da saída JSON já existente da rodada (`%TEMP%\c1.json`), sem reexecutar: 35 testes, 35 passam.

## Não resolvido (sem classificar como defeito provado)
Stops Dark e fill do ícone IA continuam suposições (iguais ao Light), sem confirmação numérica nos arquivos de auditoria.