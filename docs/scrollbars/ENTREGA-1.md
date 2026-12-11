# Scroll Bars: entrega inicial (Forja → Prisma)

Visual **não aprovado**. Avatar não iniciado. Button, Action Icon, Tags, Checkbox/Radio e baselines intactos.

## Referência
- `6104:5258` (Light; modo Color = Light Mode; sem conjunto Dark): Vertical `6104:5257` (4×276,999) e Horizontal `6104:5259` (277×4). Capturas: `docs/scrollbars/figma/6104-5258-light.png`.
- É **trilha + polegar** (barra de rolagem), não só polegar: trilha de 2px (`Background/Neutral Overlay/Neutral Overlay 50`, #22272a a 5%), polegar de 4px × 60,76 (`Neutral Overlay 350`, #22272a a 30%), ambos com raio 1000. Vertical com o polegar no topo; Horizontal no fim do curso. Dark = tokens (`#ffffff` a 5% e 30%); sem nó Dark no Figma para conferir.

## Implementado (`components/ScrollBars/ScrollBars.css`, `ScrollBars.html`)
- CSS puro sobre a rolagem nativa: `.scrollbar` (+ `--vertical` / `--horizontal`) em qualquer elemento rolável. `::-webkit-scrollbar` 4px; trilha de 2px (borda transparente de 1px nos dois lados + `background-clip: padding-box`); polegar com raio 1000. Sem JavaScript e sem arrastar customizado; ponteiro, roda e teclado continuam do navegador (o container precisa de `tabindex="0"` para rolar pelo teclado).
- Fallback Firefox (`@supports not selector(::-webkit-scrollbar)`): `scrollbar-width: thin` e `scrollbar-color` com os mesmos tokens. **Limite explícito:** nesse navegador a espessura é a "thin" nativa do sistema, não 4px, e a trilha de 2px não é configurável. Não renderizei no Firefox.
- Em Chrome ≥ 121 as propriedades padrão anulam `::-webkit-scrollbar`, por isso ficam só no `@supports`.
- Tokens: `Overlay-50` e `Overlay-350`, existentes nos dois temas; nenhum token novo. Consumidor: `Modal.css` tem scrollbar própria (`.modal__body::-webkit-scrollbar`); não alterada.

## Verificação
- Referência equivalente na demo (rolagem nativa, conteúdo ~1263px ⇒ polegar ~22% do curso). Comparação com o Figma (captura simples, Chromium com scrollbars visíveis: o headless do Playwright esconde por padrão `--hide-scrollbars`): `docs/scrollbars/compare/results.json`, `Vertical.png`, `Horizontal.png` (Figma | código | diff).
  - Dimensões: 4×277 e 277×4, iguais. Polegar: linhas 0–60 (vertical) e colunas 216–276 (horizontal) nos dois, 61px.
  - Valores residuais (tolerância 6/255): Vertical média 0,714, 5,6% dos pixels fora; Horizontal média 0,287, 0,45% fora. Origem medida no vertical: nas ~35 primeiras linhas o polegar do Figma é uniforme (189 nas 4 colunas) e o do código tem centro 180–181 e bordas 188 (trilha de 5% por baixo do polegar), diferença de 8–9/255 nas 2 colunas centrais; abaixo disso Figma e código dão os mesmos valores (181 no centro, 189 nas bordas). Trilha: 244 nas 2 colunas centrais e 255 nas bordas, idêntica em y=61…270; última linha (y=276) 245 no Figma e 250 no código. Não foi aplicada solução artificial.
  - Testei pintar a trilha em `::-webkit-scrollbar-track-piece` (fora do polegar): não alterou os valores; revertido.
- Testes (`tests/scrollbars.spec.cjs`, 3 passam): espessura 4px, cores `Overlay 50`/`Overlay 350` e raios ≥ 1000 nos dois temas (pseudo-elementos computados); trilha de 2px (regra de borda de 1px vertical e horizontal); eixos (`overflow` hidden/auto); rolagem por roda do mouse, e por teclado (End, Home, PageDown, setas ↓ e →); referência horizontal posicionada no fim.
- Imagens: `docs/scrollbars/scrollbars-demo-light.png`, `docs/scrollbars/scrollbars-demo-dark.png` (demo funcional, rolada por teclado, referências vertical e horizontal visíveis).

## Status
- **Implementado:** barra vertical/horizontal por CSS nativo, Light e Dark por tokens; fallback Firefox com limite.
- **Tokens:** conferidos nos 2 temas (computed); sem nó Dark no Figma.
- **Visual:** numérico, não aprovado; residual descrito acima.
- **Integração:** nenhum consumidor migrado (Modal tem scrollbar própria).
- **Pendente:** decidir migração do Modal; Firefox não verificado; residual do polegar no topo (8–9/255 em 2 colunas).