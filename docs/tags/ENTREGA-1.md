# Tags: entrega inicial (Forja → Prisma)

Visual **não aprovado**. Checkbox/Radio não iniciado. Button, Action Icon e as 7 baselines intactos.

## Referências e medidas reais (Plugin API, somente leitura)
- Light `6029:1994` (modo Color = Light Mode), Dark `27553:20227` (Dark Mode); 12 nós por tema. Ícone: instância `add` (18234:13791) à esquerda e à direita, 16px (Vector 8,667). Texto "Text Content", Open Sans Regular 14/20, tracking 0. Auto layout horizontal: padding 4/8, gap 4, raio 8; 140×28 (texto 84).
- Os pares de nomes duplicados **não** são temas: ambos estão em Light Mode. A 1ª linha (6029:1995, :1999, :2003, :2007, :2011, :2015) usa `Background/Semantic Overlay/<X> Overlay 100` (temático: 0,1 no Light, 0,2 no Dark); a 2ª linha (24691:30202 ... :30222) usa `Overlay/<X>/200` (primitivo, 0,2 nos dois temas). Neutral: Neutral Overlay 50 / 100. Outline: 1ª linha sem fill; 2ª com Neutral Overlay 50; ambos com stroke 1 inside `Stroke/Neutral/Neutral 700`, texto e ícone Neutral 700 (Dark #cbd4d6). Demais: texto/ícone `Text|Icon/Neutral/Neutral 900` (Light #383e41, Dark #f5f5f5).
- Inventário: `docs/tags/inventory.json` (24 linhas: ids, tema, variante, fill, classe de código). Capturas Figma: `docs/tags/figma/6029-1994-light.png`, `docs/tags/figma/27553-20227-dark.png`.

## Implementado
- `components/Tags/Tags.css`, `components/Tags/Tags.html` (antes vazios). Classes: `.tag` + `.tag--success|info|warning|danger|neutral|outline`; segundo preenchimento `.tag--overlay-200`; `.tag__label`, `.tag__icon` (opcionais).
- Ícone: filho compartilhado do Button (SVG oficial XS 16px). `scripts/build-button-icons.cjs` ganhou 1 linha (`.tag__icon`, mesmos bytes do `add-xs.svg`); `Tags.css` importa `../Button/Button.icons.css`. Sem cópia de Button/Action Icon.
- Fonte e tokens existentes: 28 `var()` em `Tags.css`, todos definidos em `dist/css`; nenhum token novo; nenhum override global. Stroke do Outline por `box-shadow` inset 1px (sem mudar layout).
- Nomes: `tag--overlay-200` e a semântica "linha 1/2" são nomes meus (o Figma tem nomes duplicados); decisão de nome fica para sua revisão.

## Verificação
- `tests/tags-values.spec.cjs` (novo; 2 testes, 24 casos): fundo, cor do texto, cor do ícone, stroke, tamanho 140×28, raio, padding, gap, ícone 16, fonte 14/20/400 por tema. Passam; `button-bindings` também (6 de 6 rodados).
- Comparação Figma × código (captura simples, 24 casos): `docs/tags/compare/results.json` e `docs/tags/compare/{light,dark}/*.png` (Figma | código | diff). Dimensões: 24/24 iguais (140×28; dW 0). Pixels fora da tolerância (>24/255): Light 8,1% (7,8–8,4), Dark 9,0% (8,1–9,6). Fundo, ícones e bordas coincidem nas tiras; a diferença está concentrada no texto (no código o texto sai com franjas coloridas, no Figma em tons de cinza). Causa não provada; nenhuma correção tipográfica feita.
- Demo: `docs/tags/tags-demo-light.png`, `docs/tags/tags-demo-dark.png` (Tags.html, 2x).

## Status
- **Implementado:** 6 variantes × 2 preenchimentos, Light e Dark, com ícone opcional.
- **Tokens:** conferidos por valor nos 2 temas (24 casos); nomes de token existem em `dist`; sem teste automatizado por nome por variante.
- **Visual:** comparação numérica feita, não aprovada; residual no texto.
- **Integração:** `Card.css` tem `.card__tag` próprio (reimplementação local, `border-radius: 8px`, `Neutral Overlay 50`); não alterado, não consome `Tags.css`. Badges não afetado.
- **Pendente:** decisão sobre nomes (`--overlay-200`); integrar Card ao Tags (fora desta tarefa); residual do texto.