# Pendências do Design System

## Execução de 09/12/2026 — análise para o Claude

581 testes passaram, 7 falharam (todos relacionados ao Card) e 1 teste obsoleto foi ignorado. Análise, hipóteses e cópias das evidências em [ANALISE-TESTES-PARA-CLAUDE.md](ANALISE-TESTES-PARA-CLAUDE.md). Nenhuma correção foi aplicada nessa análise.

Lista para a Eduarda revisar depois. "Decide" diz quem precisa definir o próximo passo.

## Componentes não feitos ou parciais
| Componente | Situação | Motivo | Decide |
|---|---|---|---|
| Menu Mobile (Header) | `collapsible` com botão menu/close (decisão provisória) | O Figma não mostra o botão | Designer |
| Rich Text Editor | Usa a edição nativa do navegador (contentEditable) | O Figma só define a barra e o campo | Eduarda |
| Cropper Slider | Resolvido: usa o componente `Slider` (Figma 315×8) | — | — |
| Chat, painel Widgets | Só o contêiner, sem os cards internos | Cards de widgets são outro componente | Eduarda |
| Chat, botão da NAI | Selo só com "carregando" e texto curto, sem as 11 variantes | Variantes 2–10 do Figma não têm spec clara | Designer |

## Palpites (o Figma não detalha)
| Componente | O que foi assumido | Decide |
|---|---|---|
| Chat, botão de ação (copiar, curtir…) | Hover e click com fundo Overlay e ícone Primary 700 | Designer |
| Header, chip "selecionado" | Primary 700 com texto claro | Designer |
| Select e Time Picker, popover | Estilo próprio, sem spec | Designer |
| Header, painel de Perfil | Lista de empresas é um slot livre (`extra`) | Eduarda |
| Support | Textos de exemplo escritos por mim | Eduarda |
| Chat, "rabinho" dos balões | Triângulo de 4 px | Designer |

## Aproximações visuais
| Componente | Aproximação | Decide |
|---|---|---|
| Snackbar | Brilho radial aproximado | Designer |
| Alert Box | Ignora o desfoque de fundo (BACKGROUND_BLUR) | Designer |
| Skeleton | Anima por CSS (o Figma é estático) | Eduarda |
| Breadcrumbs | ~23% de diferença visual na comparação | Eduarda |
| Progresso circular | Sem captura do Figma para comparar | Eduarda (quando o Figma abrir) |

## Ícones e tipografia
| Item | Situação | Decide |
|---|---|---|
| Area Icons | Agora usam os nomes exatos do Figma (finance_mode, desktop_cloud, experiment, multiple_airports etc.) | — |
| Pagination | Janela simétrica do Material UI; o Figma precisa ser ajustado | Eduarda (Figma) |

## Verificação
- Pagination e Toggle já conferidos.
- Comparação pixel a pixel dos componentes novos (do Header ao Chat) ainda não feita: o Figma segue bloqueado para download. Pertence à thread dos testes visuais.

## Ícones: Material Symbols Rounded 300 (fonte local `@material-symbols/font-300`)
| Item | Situação | Decide |
|---|---|---|
| Fonte do pacote | A fonte `font-300` traz só Grade 0 e os eixos FILL e opsz variáveis; usamos FILL 0, GRAD 0, weight 300 e opsz automático pelo tamanho. Não foi preciso o link do Google Fonts | — |
| Ícones padrão embutidos | `Button.icons.css` e `Checkbox.icons.css` ainda trazem os SVGs oficiais antigos, agora sem uso (os slots usam a fonte). Podem ser apagados quando a Eduarda aprovar | Eduarda |
| Nomes dos ícones fora do Area Icon e do Chat | Mantive os nomes equivalentes aos antigos (`help`, `info`, `error`, `warning` etc.), que existem na fonte. Falta conferir, nó a nó, se o Figma usa exatamente esses nomes | Thread dos testes visuais |
| Calibração visual | O traço agora é o da fonte (como no Figma); falta recalibrar os limites visuais de Action Icon/Tags quando o Figma abrir | Thread dos testes visuais |
| Carregamento da fonte | A fonte pesa ~640 KB; ela vai no `styles.css` do build. Os testes esperam `document.fonts.ready` | Eduarda (aceitar ou criar subconjunto só com os ícones usados) |

## Decisões tomadas
| Tema | Decisão | Quem decidiu |
|---|---|---|
| Fonte | **Open Sans é a fonte oficial geral** do Design System. A Neo Sans Pro fica só nos itens da NAI que a usam no Figma: a letra "N" do avatar da NAI (`Avatar nai`) e o número do selo do botão da NAI no Chat, sempre com Open Sans de reserva. O título do Cropper e o resto usam Open Sans. Search NAI e Search são componentes diferentes. Não há token de fonte novo. Os textos do Figma em Neo Sans Pro fora da NAI devem ser trocados por Open Sans lá | Eduarda |
| Ícones | Material Symbols Rounded, weight 300, Fill 0, Grade 0, pela fonte local `@material-symbols/font-300` (sem SVG gerado nem link externo) | Eduarda |

## Calendar "Month with period" e Table Dropdown/Options (bloco-alfa17)

- Calendar `mode="range"` feito (value/onChange `{ start, end }`). Palpites: o Figma não tem variante "hoje" (só `aria-current="date"`); clicar antes do início reinicia o período; a prévia de hover usa a mesma faixa; dias de outro mês não entram na faixa. Sem captura do Figma para comparar pixel a pixel (download bloqueado): só medidas.
- Table: `TableDropdown` (Action Icon more_vert) e `TableOptions` (menu) feitos. Palpites: sombra do menu igual à da lista do Select (o Figma indica blur 51 e background blur 80, não reproduzidos), cor do texto Neutral 900, hover Primary Overlay 100, menu alinhado à direita abaixo do botão e largura mínima 115. Não usa o Select (que é um campo), apenas seus tokens.


## Slider e Holographic Gradients (bloco-alfa17)

- Slider: o Figma tem só o componente "Slider" (usado no Cropper, 315×8) com duas variantes: Padrão (thumb 8px) e Variante 2 (thumb 14px). Medidas e cores seguem isso (trilha Neutral Overlay 100, preenchimento e thumb Primary 600). Palpites: o thumb de 14px aparece em hover, foco e arraste; anel de foco Stroke Primary 600; disabled usa Neutral Overlay 300; teclado (setas, PageUp/PageDown, Home/End) e ARIA de slider; área de toque de 24px de altura. O `input range` nativo do Cropper foi substituído.
- Holographic Gradients: medidas lidas da instância da Capa (6220:377): fundo Neutral 50, 6 formas (3 Secondary Overlay 100 e 3 Primary Overlay 100), layer blur 500 (equivale a blur(250px) no CSS) e rotações -5,62° / 54,38°, tudo escalando com a largura. Aproximado: as formas "Vector" do Figma são irregulares e aqui são elipses; a animação segue o protótipo do Figma (6191:509): 4 cenas (Home Gradient 1–4, Desktop) em fusão cruzada, 0,8s parada + dissolve de 1,5s ease-in, em laço (ciclo de 9,2s; `duration` ajusta), com `static` e prefers-reduced-motion parando na cena 1. Tamanhos Desktop, Notebook, Tablet, Mobile 375 e Mobile 360 (prop `size`) vêm das medidas do Figma (posição, tamanho, rotação e blur de cada mancha das 4 cenas); a cena não desloca as manchas (coordenadas do quadro). O componente do Figma usa Overlay 300 (padrão aqui); a instância da Capa usa Overlay 100 (`intensity="soft"`). O Footer tem fundo Neutral Overlay 500 próprio e fica por cima do componente como filho; sem teste automatizado do Footer sobre o fundo (o playground só monta texto como filho).

## Rich Text Editor refeito (bloco-alfa17)

- Barra na ordem do Figma (18536:24047): desfazer/refazer, estilo do bloco ("Normal", 188), fonte ("Open Sans", 180,5), tamanho (− 12 +, 69×20), S I U, código, link, cor do texto (A▾), cor de fundo (balde▾), caixa (Aa▾), "Imagem" (90) e alinhamento ("À esquerda", 180,5). Itens de 28×28 r8, divisores de 20, ícones Material Symbols (`replay`, `forward_media`, `notes`, `title`, `code`, `link`, `format_color_fill`, `add_photo_alternate`) em Icon Neutral 700. Removidos listas e os 3 botões de alinhamento.
- Palpites: o Figma só mostra a barra fechada, então os menus (opções de bloco, fontes, cores, caixa e alinhamento) são inventados com o estilo do menu Options da Table; a paleta de cores usa tokens à escolha; "Aa" troca MAIÚSCULAS/minúsculas/Capitalizar no texto selecionado; "Imagem" e link pedem o endereço com `window.prompt`; o tamanho começa em 12 como no Figma, mas a área editável continua em 14/20 como o placeholder até o tamanho ser mudado; o "S" é negrito (como no Figma) e o "U" fica sublinhado, embora o Figma o mostre sem sublinhado. Os estados hover/aberto usam Overlay 50/100; não há variante desabilitada no Figma. O Select do DS é um campo de formulário, por isso os menus não o reutilizam.

## Auditoria de componentes base (bloco-alfa17)

Trocado por componente base:
- Botões só com ícone (X do Modal, Filter, Support, Snackbar, Cropper e zoom ±, voltar do Section Header, "mais" do List Section Item, remover do Upload File, ações do Outline Item, remover anexo do Chat, setas da Pagination, botões de calendário/relógio dos campos de data e hora) agora usam o novo `IconButton` (uma só base de foco e reset), em vez de `<button>` próprios. Importante: no Figma esses X são **ícones soltos de 24px**, não instâncias do Action Icon (conferi nó a nó); por isso não usam o `ActionIcon` (que tem 22–56px e fundo/hover) e o visual não mudou. Se a Eduarda preferir o Action Icon no X do Modal, o tamanho muda de 24px para 32px (XS).
- Rich Text Editor: tamanho da fonte usa o `NumberButton` XS (como no Figma) e os botões só de ícone usam `IconButton`.
- Chat: o chip de link usa o `Tag` (neutral, Overlay 200), como as Tags das bolhas do Figma.
- Table: o botão do Dropdown usa o `ActionIcon`.
- Icon: `.ms-icon` passou a ter `background-color: currentColor` por padrão (ícones sem cor explícita ficavam invisíveis).

Ficaram como estão, e por quê:
- Controles que não são botões de ação do DS: abas (Tabs), opções do Segmented, dias e meses do Calendar, itens e setas numeradas da Pagination, itens de menu/lista (Sidebar apps, Header mobile, Chat opções, emojis, conversas e iniciativas, Table/RTE menus, TimePicker horas/minutos), cabeçalho do Collapse, zona de upload, SliderDots, Stepper, Footer links, Breadcrumbs, alças do Cropper.
- Header: botão do avatar no menu mobile (envolve um Avatar) e chip de conta selecionável (`account-chip`, vira Primary 700 quando escolhido; o Tag do DS não tem estado selecionado).
- Sidebar: o selo numérico de 14px do `SidebarButton` (o `Badge` do DS tem 22px) e o selo do botão NAI do Chat.
- Collapse: a barra de progresso própria (preenchimento Sucess 500 e % Neutral 500, medidas do Figma que o `ProgressBar` não tem); tentei trocar e voltei atrás.
- Chat: botões próprios do Chat (ação, NAI, play do áudio) são o componente `button_chat` do Figma, sem equivalente no DS; o campo de mensagem é a "Search NAI" (outro componente).
- Header, Chat e Sidebar ainda usam avatar/selos/tags específicos do Figma; não achei desvio de medidas nos testes.

## Conferência do básico e correção do Card (bloco-alfa19)

- As 7 falhas do Card eram causadas por um erro meu na entrega anterior: o `harness.tsx` que gravei sobrescreveu a versão com as variações do Card (`parts`) e o texto exato do Figma. Restaurado (com o `Icon` registrado); nenhum componente, tolerância ou teste foi alterado. Os testes de medidas do Card passam; os visuais (`figma-visual-extra`) dependem das imagens do Figma desta pasta e devem ser rodados pela Eduarda.
- Reuso conferido: botões só de ícone usam `IconButton`, botões de texto/ícone com estados usam `Button`/`ActionIcon`, tamanho do editor usa `NumberButton`, chips do Chat usam `Tag`, campos usam `Field`/`TextInput`/`Search`, listas usam `Checkbox`/`Toggle`/`Avatar`/`Tag`, tooltip, badge e barra de progresso usam os componentes base. Exceções e motivos: seção "Auditoria de componentes base".
- Tokens: nenhuma cor fixa (hex/rgb) restou nos componentes. O gradiente do `card-icon--gradient-1/2` usava hex e agora usa os primitivos (Secondary 700/600/100/400, Primary 600/500/400/300, Neutral 300). Fonte: todas Open Sans (`--Family-Brand` ou literal), exceto Neo Sans Pro nos itens da NAI. Ícones: só pela fonte Material Symbols via `Icon`.
- Resta (visual, não bloqueia o uso): comparação pixel a pixel contra o Figma dos componentes migrados e das variantes Notebook/Tablet/Mobile do Holographic Gradients; veja as seções acima.

## Reuso dos 6 componentes base e limpeza (bloco-alfa20)

- Button / Action Icon / Tags / Checkbox+Radio / Scroll Bars / Avatar: conferidos por grep. Button: AlertBox, BottomBar, Calendar, Card, Cropper, EmptyState, Filter, GuidedTour, Header, Modal, Support, Table. Action Icon: BottomBar, Calendar, SectionHeader, Table. Tag: Chat (chip de link). Checkbox: ListSectionItem (e o Radio é o próprio componente base; Segmented e Tabs usam role radio/tab próprios). Avatar: AreaIcon, Header, ListSectionItem.
- Scroll Bars: antes só o `ScrollArea` tinha a barra do Figma; Select, TimePicker, Data Viz (legenda), Rich Text Editor e Highlight Term Tooltip tinham barra do navegador ou cópia própria. Agora usam a classe/componente `ScrollArea` (4px, trilha Overlay 50, polegar Overlay 350). As listas do Chat (iniciativas e conversas) ficam sem barra de propósito (decisão anterior).
- Avatares do Chat/Data Viz (Top Courses) e outros desenhados à mão: não encontrei avatar, tag ou checkbox reimplementados; o Chat usa seus próprios selos do Figma (`button_chat`, NAI).
- Auditoria de componentes do Figma: todas as páginas de componentes do arquivo (Alert Box … Widget) têm pasta em `src/components` e export em `src/index.ts`; Logo SENAI = `Logo`, Icons = `Icon`. Grids, Spacing, Elevation, Glassmorphism e Typography são fundamentos (tokens), não componentes. `docs/auditoria-figma.md` é de uma fase anterior (21 pastas vazias, tokens inexistentes) e está desatualizado: nenhuma pasta vazia e nenhum token inexistente hoje (conferido por grep).
- Limpeza: ver `docs/LIMPEZA.md`.

## Fase 2: comparação pixel a pixel dos componentes novos (bloco-alfa22)

- Pendente, depende de capturas do Figma: Header, Sidebar, Footer, Breadcrumbs, Chat, Slider, Calendar "Month with period", Rich Text Editor e Table Dropdown/Options ainda não têm teste de pixel. A infraestrutura existe (`docs/figma-visual-extra.md`), mas a captura (`get_screenshot` do Figma) devolve uma URL temporária que o ambiente em nuvem não consegue baixar (www.figma.com é bloqueado pelo proxy). Estes componentes seguem cobertos por testes de medidas lidas do Figma (posição, tamanho, tokens).
- Como fechar: exportar cada nó em PNG 1x do Figma (ou liberar o host www.figma.com em Configurações > Ambiente > Rede), salvar em `docs/<componente>/figma/<nodeId>-light.png`, acrescentar as linhas `nome|x|y|w|h` em `tests/support/figma-variants-2.ts` e um adaptador em `tests/figma-visual-extra.spec.ts`, e calibrar com `UPDATE_BUDGETS=1 npx playwright test tests/figma-visual-extra.spec.ts`.
- Variantes escuras: só entram onde existe quadro escuro no Figma; nada novo foi encontrado além das já testadas.
- Holographic Gradients: variantes Desktop, Notebook, Tablet, Mobile 375 e Mobile 360 implementadas (prop `size`) a partir das medidas do Figma; o desvio de deslocamento das cenas no Desktop (posições somavam o deslocamento do grupo) foi corrigido, agora as manchas ficam nas coordenadas do quadro.

## Auditoria estrutural (bloco-alfa23)

Ver `docs/AUDITORIA-ESTRUTURAL.md` e o teste `tests/estrutura.spec.ts`. Decisão provisória: `HeaderMobileMenu collapsible` (botão abrir/fechar); menus do Rich Text, popover do Select/TimePicker e estados do Slider seguem os tokens existentes e dependem do designer.
