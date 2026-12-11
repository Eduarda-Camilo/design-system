# Checkbox + Radio: entrega inicial (Forja → Prisma)

Visual **não aprovado**. Scroll Bars não iniciado. Button, Action Icon, Tags e as 7 baselines intactos.

## Referências e medidas (Plugin API, somente leitura)
- Light `1477:377` (Color = Light Mode) e Dark `25405:5995` (Dark Mode); 24 nós cada (Checkboxes/Radio buttons × Default/Hover/Selected/Disable × Left/Right/No text). `25405:5882` é um terceiro conjunto Light (não usado). Inventário: `docs/checkbox/inventory.json` (48 linhas). Capturas: `docs/checkbox/figma/1477-377-light.png`, `docs/checkbox/figma/25405-5995-dark.png`.
- Linha 28px: padding 4, gap 8, raio 8 (No text: checkbox raio 10, radio circular); caixa 20×20 com stroke 1 inside (checkbox raio 8, radio circular); texto Open Sans Regular 14/20 (largura 78 no Figma = linha fixa de 114). Hover: linha com `Primary Overlay 50` e stroke da caixa `Stroke/Primary/Primary 700`. Selected: checkbox fill e stroke Primary 700 com ícone `check` 16px (18329:7176, Vector 9,97×7,1) `Icon/Neutral/Light`; radio com Ellipse 14×14 Primary 700. Disable: caixa `Background/Neutral/Neutral 150` (fill e stroke), texto Neutral 700.
- Anomalias do Figma: o radio Selected/Left `8189:4069` (x=19,5) usa stroke `Neutral Overlay 200` em vez de `Stroke/Neutral/Neutral 200` (os outros 3 radios Selected e o dark usam o segundo); checkbox Selected/Left e Hover/Left medem 118 (texto 82) contra 114 nos demais. Usei o token majoritário.

## Defeitos concretos corrigidos (`components/Checkbox/Checkbox.css`)
1. Sem a linha de 28px: faltavam padding 4 e raio 8; Hover não preenchia a linha com Primary Overlay 50.
2. Ícone do check: SVG inline próprio de 14px; agora o SVG oficial `check` (16px) por máscara (`Checkbox.icons.css`, gerado de `components/Checkbox/assets/check.svg` pelo gerador existente `scripts/build-button-icons.cjs`). Os callsites da demo perderam o `<svg>`; `.checkbox__box svg` legado fica oculto.
3. Miolo do radio: 10px → 14px.
4. Valores literais trocados por tokens (`Spacing-XXS/XXXS`, `Corner-XXS`); `letter-spacing` com `--Body-Small-Tracking`; rótulo com `flex: 1 0 auto` (preenche a linha quando a largura é fixa, como no Figma).
5. No text: linha 28×28 com raio 10 (checkbox) e circular (radio).
6. Demo `Checkbox.html`: carregava só `tokens-light`, sem `size.css`, e o botão de tema trocava o `href` por `tokens-dark.css`, que só vale com `data-theme="dark"`, então o dark nunca aplicava; agora carrega os dois e alterna `data-theme`. Só na página de demo; nenhum token global tocado.
Sem token novo (todos existem em `dist/css`); `Corner` de 10px do No text é literal (não há token de 10).

## Preservado (sem referência no Figma, não validado visualmente)
- Selected+Disabled (fundo Neutral 300 / miolo Neutral 400) e foco-visível (outline Primary 700): são do input nativo/acessibilidade; mantidos. Inputs nativos intactos.

## Verificação
- `tests/checkbox-values.spec.cjs` (novo, 3 testes): por tema e tipo, os 4 estados com linha/padding/gap/raio/stroke/fill/cor do texto/check 16px/miolo 14px; e comportamento nativo: clique na caixa e no rótulo, Espaço, foco-visível, exclusividade do grupo de radio, disabled não seleciona, disabled+checked permanece. Passam.
- Comparação Figma × código (48 casos; captura simples, harness descartável em %TEMP%, mesma largura de linha do Figma): `docs/checkbox/compare/results.json` e `{light,dark}/*.png` (Figma | código | diff). Dimensões iguais (dW 0 nos 48). Pixels fora da tolerância (>24/255): **No text** Light 1,5%, Dark 0,1%; **com texto** Light 15,2%, Dark 16,0%. Nas tiras com texto, a caixa, o ícone e o fundo coincidem e a diferença está no texto (franjas coloridas no código, tons de cinza no Figma; mesma ocorrência de Button e Tags, causa não provada).
- Pixel exato nos cardeais do radio: no hover do radio sem texto, o traço de 1px do código fica espalhado em 2 pixels (≈90%/10%), enquanto no Figma é 1 pixel pleno; no checkbox coincide exatamente. Causa não provada.
- Demo: `docs/checkbox/checkbox-demo-light.png`, `docs/checkbox/checkbox-demo-dark.png`.

## Status
- **Implementado:** 2 componentes × 3 posições × 4 estados nos dois temas; ícone oficial.
- **Tokens:** valores por tema conferidos nos 4 estados (teste); bindings por nome conferidos pela leitura do Plugin API, sem teste automatizado por nome.
- **Visual:** numérico, não aprovado; residual no texto e no traço do radio.
- **Integração:** nenhum consumidor de `.checkbox`/`.radio` encontrado (Filter usa classes próprias); Filter não alterado.
- **Pendente:** decisão sobre a anomalia do radio Selected/Left; referência visual para Selected+Disabled e foco; residual do texto.