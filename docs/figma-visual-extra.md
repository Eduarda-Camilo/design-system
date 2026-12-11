# Testes visuais Figma × React — componentes além dos 6 base

Spec: `tests/figma-visual-extra.spec.ts` · inventário das variantes: `tests/support/figma-variants.ts` e `figma-variants-2.ts` ·
orçamentos: `tests/figma-budgets-extra.json` (chave por plataforma: `win32`, `linux`, `darwin`).

## Como funciona
- Cada grupo (componente × tema) compara cada variante do Figma (recorte da captura em `docs/<componente>/figma/<idDoNó>-<tema>.png`, escala 1)
  com o componente React montado no harness. Tiras Figma | Código | Diff em `test-results/figma/<componente>/<tema>/`.
- Cada grupo é um teste independente (uma falha não interrompe a suíte). O teste falha se algum item passar do orçamento
  (% de pixels fora da tolerância 24/255, ou diferença de dimensão em px).
- Cada caso abre uma página nova (componentes não controlados — Toggle, Search, Calendar — guardam estado entre montagens).
- Plataforma sem calibração própria usa a de outra plataforma + 4 pontos percentuais (anti-aliasing de texto difere por SO).
  Para calibrar: `$env:UPDATE_BUDGETS="1"; npx playwright test tests/figma-visual-extra.spec.ts` (PowerShell) — grava na chave da plataforma atual.
  **Só o `win32` foi calibrado; a thread em nuvem (Linux) deve rodar o comando acima uma vez.**
- Para reutilizar uma captura num novo componente: baixe o nó com `get_screenshot` (`maxDimension` ≥ lado maior), salve em
  `docs/<componente>/figma/`, acrescente as linhas `nome da variante|x|y|w|h` (posições relativas ao nó, via Plugin API) em `figma-variants-2.ts`
  e um adaptador (variante → props) em `figma-visual-extra.spec.ts`.

## Tema
O Figma captura vários conjuntos "claros" sobre fundo escuro (Toggle, Progress Bar, Pagination, Table, List Section Item, Breadcrumbs…) e o contrário: o tema do React segue o fundo da captura (luminância). Exceção: Tooltip (`KEY_DRIVEN`), cujo fundo não acompanha o tema.

## Textos-modelo do Figma
O Figma mostra "000" / "000%" em Number Button, Progress Bar e contador do Text Area; o teste troca o texto renderizado antes do screenshot
(a lógica do componente não muda). Card: a foto (366×244) é copiada do Figma antes de comparar (fora do escopo do componente).

## Cobertura
Com captura clara e escura: Badge, Tooltip, Search, Text Area, Pagination, Calendar (Month/Months/Years), Calendar Day, Area Icons, Alert Box, Card, Card Sample,
List Section Item, Modal, Breadcrumbs. Só claro (o Figma não tem conjunto escuro): Toggle, Progress Bar, Logo, Number Button, Table (Linha), Footer, Bottom Bar,
Highlight Term Tooltip. Card (7731:291), Card variações (7731:15516) e Card Sample (22461:13726) comparados variante a variante. Progresso circular: captura do nó 8806:208 (48, 56 e 66 px, 75%).

## Pendências conhecidas
- **Area Icons** (desvio aceito pela Eduarda: ficam com ícones do Material UI, sem igualar o Figma): 19 de 22 eixos usam glifos MUI diferentes dos do Figma (ex.: Operações financeiras, Design, Comunicação midiática, Manufatura). Corrigir exige exportar os SVGs do Figma. Orçamento atual ~20%.
- **Breadcrumbs**: ~23% por antialiasing de texto + ajuste de 1px; item "…" já alinhado ao Figma (12×14).
- Calendar "Month with period", Table Container/Células e Calendar Header Items não têm teste visual ainda.
