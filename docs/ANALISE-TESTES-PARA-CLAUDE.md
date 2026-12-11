# Análise da execução para revisão pelo Claude

Data: 09/12/2026. Registro solicitado pela Eduarda para análise posterior. Nenhuma correção de componentes ou testes foi feita pelo Codex nesta análise.

## Resultado da execução

O log registra `npm test` / Playwright, não a saída de instalação de dependências. Foram 589 testes: **581 passaram, 7 falharam e 1 foi ignorado**, em **22,8 minutos**. O arquivo `.last-run.json` também registra status `failed` e sete IDs de falha.

O teste ignorado é `tests/symbols.spec.ts`, marcado explicitamente com `test.skip` por ter sido substituído por `tests/icons.spec.ts`.

## Sete falhas, todas relacionadas ao Card

| Grupo | Testes com falha | Evidência |
| --- | --- | --- |
| Geometria do Card | 4: light/dark, normal/hover, em `tests/specs-figma-2.spec.ts:494` | Esperado 398 × 658 px; recebido 398 × 738 px. A primeira asserção falha em `:496`, antes de avaliar as demais medidas desse teste. |
| Comparação visual do Card | 2: `card:light` e `card:dark`, em `tests/figma-visual-extra.spec.ts` | +80 px na altura. Pior diferença de pixels: 19,15% no claro e 20,13% no escuro. |
| Variações do Card | 1 grupo: `card-variations:light`, com dez variantes | Todas as dez variantes ultrapassam o orçamento. Pior diferença: 87,96%; maior desvio de altura: 468 px. |

O componente diferente chamado **CardSample** (`card-sample:light/dark`) passou nas comparações visuais. Não confundir com o helper de testes **SampleCard**, que monta o Card de curso.

## Achados no código e na imagem comparativa

### Descrição do Card básico

`playground/harness.tsx:23` define `SampleCard` com um texto longo de Lorem Ipsum. Na imagem `Variant_Default.png`, a referência do Figma encerra a descrição em “essentially unchanged.”; o código continua por mais quatro linhas. O CSS da descrição usa line-height de 20 px, compatível com os 80 px adicionais observados.

O exemplo também difere no conteúdo da Tag e da segunda linha de informações. Portanto, mesmo corrigindo a altura, é preciso conferir a equivalência do conteúdo antes de atribuir todos os pixels diferentes ao componente.

### Configuração de variações ignorada

Em `tests/figma-visual-extra.spec.ts:46`, `CARD_VARIATIONS` especifica partes distintas (`image`, `progress`, `desc`, `infos`, `btn1`, `btn2` etc.). O adaptador em `:59` passa a configuração como `props.parts` para `SampleCard`.

Entretanto, `SampleCard` monta header, imagem, descrição, infos e as duas ações por padrão e apenas espalha `...props` no Card. Não interpreta `parts`, `btnLabel` ou `btnIcon`. O componente `Card` também não interpreta essas opções do helper. Assim, pedir uma variação sem imagem ou com um só botão não remove essas partes do exemplo.

Isso é uma inconsistência concreta na montagem dos casos. Explica por que variantes de referência entre 270 e 602 px acabam com 738 px no código; V9 e V10 ainda crescem conforme o título e a largura. Não comprova, por si só, que o componente esteja totalmente correto.

## Próxima investigação sugerida

Conferir os dados do exemplo e o mapeamento das variações com as referências já salvas do Figma; depois validar apenas os casos do Card. Só então avaliar desvios restantes do componente/CSS. A seção “Não mexer” de `CODEX-BRIEF.md` restringe alterações em componentes, estilos, tokens e testes visuais; este registro não amplia a autorização de edição. Não aumentar orçamentos para mascarar os desvios.

## Evidências preservadas

Os relatórios originais em `test-results/` podem ser sobrescritos na próxima execução. Uma cópia das evidências desta análise está em [analises/2026-12-09-card](analises/2026-12-09-card/):

- `test-saida.txt`: saída completa da execução.
- `last-run.json`: estado final do Playwright.
- `card-light.json`, `card-dark.json`, `card-variations-light.json`: medidas e percentuais.
- `card-light-default.png` e `card-variations-v7.png`: comparações Figma | Código | Diff.

## Relação com o trabalho do Codex

O empacotamento foi preparado em `.codex-preparacao/pacote`, separado do projeto original, na branch `codex/empacotamento`. Nenhuma mudança desse empacotamento foi aplicada aos componentes ou testes originais. O status e as pendências próprias desse trabalho estão em `.codex-preparacao/pacote/docs/DIAGNOSTICO-PACOTE.md`.

## Atualização de 10/12/2026 — novas verificações na cópia do Codex

A entrega acumulada está na branch `codex/entrega` da cópia isolada. Foram adicionados testes novos de acessibilidade/teclado: **33 passaram e 4 falharam**, com os 24 cenários axe aprovados. Permaneceram pendências de contenção do foco no Modal, Home do Select em opção desabilitada, navegação do Tabs com aba disabled e navegação diária por setas no Calendar.

Esses componentes não foram alterados. Reprodução, asserções e evidências estão em [ACESSIBILIDADE.md](../.codex-preparacao/pacote/docs/ACESSIBILIDADE.md) e [resumo de qualidade](../.codex-preparacao/pacote/docs/qualidade/resultado.json). O lint também registrou 53 avisos em arquivos recebidos/protegidos; noUncheckedIndexedAccess foi avaliado, com 115 diagnósticos, e não foi ativado.

Esses achados são separados das sete falhas originais do Card acima. Ao integrar, preservar eventuais correções feitas no original; não substituir a pasta inteira pela cópia do Codex.

## Atualização final de 10/12/2026 — cinco etapas autorizadas pela Eduarda

Esta atualização substitui o status da seção anterior. A branch atual da cópia é `codex/etapas-1-a-5`. A Eduarda autorizou correções restritas de ARIA, foco e rótulos, além da remoção do CSS legado sem uso. As quatro falhas de teclado foram corrigidas **somente na cópia isolada**, e os **59 testes de acessibilidade passaram**, antes e depois da limpeza, sem ignorados. Os cinco testes de empacotamento também passaram nas duas rodadas.

Storybook: **926 stories para 111 componentes**, todas renderizadas sem erros; 111 READMEs com exemplos compilados. Build, TypeScript strict, tipos de consumo e lint passaram (zero erros, 52 avisos existentes). CI sem testes visuais, Changesets e changelog configurados; nenhuma publicação ou execução remota foi feita.

Foram removidos 19 CSS legados e o teste obsoleto de símbolos. Os 807 arquivos protegidos/builds comparados ficaram idênticos byte a byte; as 18 capturas da limpeza e as 18 das correções de acessibilidade ficaram sem diferenças nos exemplos verificados. CSS ativo, tokens, testes visuais e orçamentos recebidos foram preservados.

O `.tgz` foi instalado em app Vite fora do projeto com Button/Modal/Card/Icon e um CSS. **Revisão visual pendente para o Claude:** Icon inline isolado não respeita o tamanho (24 px em flex, 1036 px no caso inline), embora a fonte Material Symbols carregue corretamente. Essa correção de layout ficou fora do escopo permitido. As decisões restantes de produto estão em [pendencias.md](../.codex-preparacao/pacote/docs/pendencias.md).

Entrega e evidências: [ENTREGA-CODEX.md](../.codex-preparacao/pacote/docs/ENTREGA-CODEX.md), [EMPACOTAMENTO.md](../.codex-preparacao/pacote/docs/EMPACOTAMENTO.md), [LIMPEZA.md](../.codex-preparacao/pacote/docs/LIMPEZA.md) e [resultado.json](../.codex-preparacao/pacote/docs/qualidade/resultado.json). Integrar por comparação de commits/arquivos para preservar seu trabalho simultâneo. Os resultados históricos do Card acima continuam guardados; não foi feita nova auditoria visual do Card nesta rodada.
