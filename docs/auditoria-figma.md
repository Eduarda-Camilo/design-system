# Auditoria Figma × código — componentes fora dos 6 base

Data: 2026-12-09 · Modo: somente leitura · Figma: Design System DN (KDg6yfY533rksuzdYeYnmm)

## Resposta curta
Não foi tudo conferido "no olho", mas também não está tudo fiel. O que é estrutural (Badges, Alert Box) bate com o Figma. O que foi feito de olho aparece em duas formas: (1) nomes de token que não existem e (2) medidas e tipografia diferentes do Figma (Pagination, Progress Bar). 21 de 42 pastas de componente estão vazias.

## Método e cobertura (honesto)
- **Verificação 1 (var() existe em dist/css): feita para os 21 CSS com conteúdo.** Automática, cobertura 100%.
- **Verificação 2 (medidas/tipografia/estados vs Figma): feita em profundidade só para 4 componentes** (Badges, Alert Box, Pagination, Progress Bar), via get_design_context. Os outros 17 estão avaliados só por tokens + literais. Os vereditos deles são provisórios.
- Observação: `componentes-figma.txt` aponta para OUTRO arquivo Figma (NbKnKZzkPIlu6hAUHZ029C), não o "Design System DN". Os CSS antigos provavelmente nasceram dele; os node-ids ali não valem no arquivo certo.

## 1. Tokens inexistentes (38 referências únicas por componente, 10 componentes)
Existem 440 variáveis definidas em dist/css. Faltantes por componente:

| Componente | Token usado (não existe) | Provável correto |
|---|---|---|
| Calendar | Background-{Danger,Info,Success,Warning}-*-500 | Background-Semantic-{Danger,Info,Sucess,Warning}-*-600/700 |
| Card | Background-Neutral-Neutral-200; Stroke-Primary-Primary-500 | Neutral-150 ou 100; Stroke-Primary-Primary-600/700 |
| Collapse | Background-Neutral-Neutral-200 | Neutral-150 ou 100 |
| Cropper | Neutral-200, Background-Neutral-White, Stroke-Neutral-Light, Stroke-Primary-Primary-500 | Background-Neutral-Light; Stroke ... conferir no Figma |
| Modal (11) | Semantic-Error-* (100/600/700), Info/Success/Warning-100, Icon-Semantic-*-600, Text-Neutral-400 | Semantic-**Danger**-*, Overlay-*-100, ... |
| OutlineItem (6) | Semantic-Error-100, Icon-Neutral-400, Icon-Semantic-Error-600, Stroke-Primary-300, Text-Neutral-400/600 | idem |
| Pagination (3) | Icon-Neutral-300, Stroke-Primary-300, Text-Neutral-400 | idem |
| ProgressBar (5) | Semantic-Error/Success/Warning-500, Text-Semantic-Error/Success-700 | Danger/**Sucess**-600/700 |
| SectionHeader | Heading-M-Size, Heading-S-Size | não há "Heading"; escala é Headline/Title |

Padrões da causa: (a) **"Error" no código × "Danger" no Figma**; (b) **"Success" no código × "Sucess" (typo) no Figma** — o typo é do Figma e precisa ser seguido; (c) **escalas 200/300/400/500 inventadas** (a escala real é 50/100/150/…/950 e 600/700/800 para semânticos); (d) "Heading-*" não existe.

## 2. Literais (hardcoded) fora de comentário
- Card:46 `box-shadow: 0 4px 16px rgba(0,0,0,.08)` → usar token de Elevation.
- Cropper:105/118 `rgba(0,0,0,.5)` (máscara) → token de overlay.
- ProgressBar:180-184 `rgba(255,255,255,.15)` (skeleton/shimmer) → token overlay.
- Muitos `px` literais (50–60 por arquivo em Card, Cropper, Calendar). Medidas de layout em px são aceitáveis quando o Figma usa o mesmo valor, mas devem mapear para Spacing/Corner quando existir token.

## 3. Veredito por componente

### Verificados contra o Figma
| Componente | Veredito | Divergências concretas (código × Figma) |
|---|---|---|
| **Badges** | **Fiel** | Badge numérico 22px, padding XXXS/XXS, bolinha 8px, cores Danger-600/Warning-600/Info-600/Sucess-700/Overlay-350 e texto Neutral-950 no Disable: tudo igual. Texto Caption-XXXS igual. |
| **Alert Box** | **Fiel** (desktop) | 436px, padding M(24), gap S(16), radius XS(12), ícone 48/36, título Title-L, corpo Body-S: igual. Mobile (355px, padding S) não foi conferido no Figma. |
| **Pagination** | **Parcialmente** | Texto das páginas: código Body-S (16px) × Figma Body-XXS (12px/18). Botões de página: código 32×32 × Figma ~27px de largura, padding 4/8. Setas: código 32px com ícone 20px × Figma ícone 24px. Input "Ir para página": código 48px × Figma 40px + seta 24px. Página ativa: Figma bg Primary-700, peso 600. 3 tokens inexistentes. Variante "small" e "info" no código não existem no Figma. |
| **Progress Bar** | **Parcialmente / de olho** | Barra 8px e radius 100: igual. Rótulo: código Body-S/Medium × Figma Body-XS (14px) Regular; indicador Bold. Gap vertical: código Spacing-XS × Figma 4px (variante 1) / XXS 8px (variante 2). Largura de % na variante 2: Figma 32px, Body-XXS bold; código min-width 36px. Figma tem **2 variantes**; código tem circular (32/48/64), segmentada, alturas 4/12px, indeterminado — nada disso está no Figma. 5 tokens inexistentes; trilha usa Overlay-100 no Figma. |

### Avaliados só por tokens/literais (sem checagem de medidas no Figma — provisório)
| Componente | Veredito provisório | Observação |
|---|---|---|
| Breadcrumbs | Provavelmente fiel | 0 tokens faltando, 0 literais, poucos px |
| EmptyState | Provavelmente fiel | 0 faltando |
| FeedbackAlert | Provavelmente fiel | 0 faltando |
| Filter | Provavelmente fiel | 0 faltando |
| Footer | Provavelmente fiel | 0 faltando (hex só em comentário) |
| GuidedTour | Provavelmente fiel | 0 faltando |
| Header | Provavelmente fiel | 0 faltando |
| TimePicker | Provavelmente fiel | 0 faltando |
| Number Button | Provavelmente fiel | 0 faltando; pasta duplicada vazia `NumberButton/` |
| DataViz | A conferir | 0 faltando, mas 170 var() e 17 KB: maior risco de divergência de medida |
| Calendar | Parcialmente | 4 tokens inexistentes (cores de status) |
| Card | Parcialmente | 2 tokens + sombra literal |
| Collapse | Parcialmente | 1 token inexistente |
| Cropper | Parcialmente | 4 tokens + rgba literais |
| Modal | De olho (tokens) | 11 tokens inexistentes, todos nas variantes semânticas (Error/Info/Success/Warning) — as variantes de status vão renderizar sem cor |
| OutlineItem | De olho (tokens) | 6 tokens inexistentes |
| SectionHeader | Parcialmente | usa Heading-* que não existe: títulos sem tamanho |

### Vazios (arquivo com 0 bytes) — 21
BottomBar, Chat, DatePicker, HighlightTermTooltip, ListSectionItem, NumberButton (duplicata), RichTextEditor, Segmented, Select, Skeleton, SliderDots, Snackbar, Stepper, Support, Tab, Table, Textfield, Toggle, Tooltip, UploadFileModal, Widget.
Observação: Textfield, Select, Toggle, Tab, Table, Tooltip e Snackbar são componentes básicos que quase toda tela precisa.

## 4. Lista priorizada do que corrigir
1. **Trocar os tokens inexistentes** (10 componentes; Modal e ProgressBar primeiro, pois ficam sem cor de status). Regra: Error→Danger, Success→Sucess, escalas 200/300/400/500 → escala real; Heading-* → Title/Headline. Isso é mecânico e dá para validar com um script (já existe `scripts/sync-check.mjs` como base).
2. **Pagination e Progress Bar**: alinhar tipografia (Body-XXS / Body-XS), tamanhos (27px/24px ícone, gaps 4/8) e remover variantes que não existem no Figma (ou confirmar com design se são intencionais).
3. **Conferir medidas no Figma** dos 17 componentes ainda provisórios, começando por Modal, Card, Calendar, DataViz, Header.
4. **Substituir literais** (sombra do Card, rgba do Cropper e shimmer do ProgressBar) por tokens de Elevation/Overlay.
5. **Componentes vazios**: priorizar Textfield, Select, Toggle, Tab, Tooltip, Snackbar, Table.
6. **Higiene**: remover pasta duplicada `NumberButton/`; atualizar `componentes-figma.txt` para o arquivo Figma correto; acrescentar um teste automático "todo var() existe em dist/css" no CI para esse tipo de erro não voltar.
7. **Modo escuro**: tokens-dark.css existe, mas não foi validado se os componentes legados aplicam o tema.
