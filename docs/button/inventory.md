# Button: inventario Figma e mapeamento variante -> codigo

Fonte: Figma MCP get_metadata (cada conjunto com 240 filhos `symbol`).
- Light: `5608:389` (https://www.figma.com/design/NbKnKZzkPIlu6hAUHZ029C/Design-System?node-id=5608-389)
- Dark: `26219:9795` (https://www.figma.com/design/NbKnKZzkPIlu6hAUHZ029C/Design-System?node-id=26219-9795)

Tema identificado por `get_variable_defs` (arquivos `figma-variable-defs-*.json`): em 26219:9795 `theme.colors.text.primary700=#ffffff` e `backgound.neutralOverlay900=#22272ae5`; em 5608:389 `#bf340f` e `#ffffffe5`. Os nomes das 240 variantes sao identicos nos dois conjuntos (diff de nomes = 0) e as dimensoes tambem.

Propriedades reais: Variant (Filled, Outline, Subtle, IA, Light) x Size (LG, MD, SM, XS) x State (Default, Hover, Click, Disable) x Position Icon (Off, Left, Right) = 240 por conjunto. A contagem foi lida do metadata, nao multiplicada; coincide com o produto porque nao ha lacunas apos a normalizacao abaixo.

## Anomalia normalizada

`15009:33147` (Light) e `26219:10222` (Dark): nome original `Variant=Filled, Size=XS, State=Click, Position Icon=Disable`. `Position Icon` so tem Off/Left/Right e o preenchimento e o disabled (Primary overlay 300; evidencia Prisma: `.maestri/roles/8ba148dc-b23b-42c1-806b-a219c72447be/audit-metadata.json`). Sem normalizar, faltaria `Filled XS Disable Off` e haveria um Click duplicado. Normalizado para `State=Disable, Position Icon=Off`; o nome original esta preservado em `figma-variants-raw.json` (`originalState`, `originalPositionIcon`, `normalizationNote`).

## Larguras x alturas Figma por tamanho

| Size | Off | Left/Right | Icone | Gap | Padding (tokens) | Raio |
|---|---|---|---|---|---|---|
| LG | 167x56 | 199x56 | 24 | 8 | 16/32 (Spacing S/L) | 12 (Corner XS) |
| MD | 139x48 | 167x48 | 20 | 8 | 12/24 (XS/M) | 12 (Corner XS) |
| SM | 112x40 | 138x40 | 18 | 8 | 8/16 (XXS/S) | 8 (Corner XXS) |
| XS | 93x32 | 113x32 | 16 | 4 | 8/12 (XXS/XS) | 8 (Corner XXS) |

Alturas fixas (`h-[56|48|40|32]`), conforme `get_design_context` de 5608:392, 5608:680, 5608:656 e 5608:626.

## Mapeamento

- Classe: `.btn .btn--{filled|outline|subtle|light|ia} .btn--{lg|md|sm|xs}`.
- Default: sem pseudo-classe. Hover: `:hover`. Click: `:active`. Disable: atributo `disabled` (ou `.btn--disabled`).
- Position Icon Left/Right: `<span class="btn__icon" aria-hidden="true"></span>` antes/depois do texto; Off: sem slot.
- Tema: `data-theme="dark"` em `<html>`; Light e o padrao (`:root`).
- Estados Hover/Click nao existem como classe estatica; a comparacao os forca por CDP (`CSS.forcePseudoState`).

Tabela completa (480 comparacoes): `inventory.json` (uma linha por combinacao com ids Light/Dark, seletor, metricas) e `compare/results.md`.

