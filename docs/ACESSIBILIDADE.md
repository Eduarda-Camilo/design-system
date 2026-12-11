# Acessibilidade e teclado — 10/12/2026

Resultado final: **59 testes passaram, 0 falhas e 0 ignorados**: 34 varreduras axe (17 componentes × claro/escuro) e 25 cenários de teclado/ARIA. Os nove componentes solicitados estão cobertos. As regras WCAG 2 A/AA e 2.1 AA selecionadas passaram; isso não certifica acessibilidade integral.

A instrução mais recente da Eduarda autorizou correções de ARIA, foco e rótulos. As quatro falhas da primeira auditoria foram corrigidas, mantendo as asserções ativas.

| Componente | Correção e cobertura |
| --- | --- |
| Modal | Tab/Shift+Tab permanecem no diálogo, foco inicial, Escape e retorno ao disparador. |
| Select | Combobox e lista nomeados; Home/End, setas e busca ignoram opções desabilitadas; nenhuma opção ativa inválida quando todas estão desabilitadas. |
| Tabs | Navegação por setas/Home/End pula abas disabled; nome do tablist e estado selecionado preservados. |
| Calendar | Setas, Home/End e mudança de mês deslocam o foco para uma data habilitada; Enter seleciona. |
| DatePicker | Relação combobox/diálogo, mensagem associada, Alt+seta para baixo, seleção e Escape com retorno ao disparador; digitação manual preservada. |
| TimePicker | Relação combobox/diálogo, navegação entre opções/colunas, entrada por Tab mesmo com minuto fora da grade, Escape e retorno de foco. |
| Pagination | IDs únicos para o campo de salto e seu rótulo em múltiplas instâncias. |
| Collapse | Cabeçalho identifica a região; botão nativo responde a Enter/Espaço e expõe expansão. |
| Snackbar | Região live com aria-atomic; ações e fechamento por teclado. O exemplo consumidor restaura o foco após remover o aviso. |

FieldLabel recebeu somente um ID interno derivado de htmlFor para associar o rótulo do Select. Nenhuma prop pública foi renomeada. Não houve mudanças em CSS ativo, tokens ou testes visuais recebidos.

As 18 capturas selecionadas antes/depois das correções mantiveram pixels e dimensões. Há ainda 18 comparações da limpeza, incluindo o modal aberto completo. Isso verifica esses exemplos e não substitui a suíte visual Figma inteira, que não foi repetida.

Reprodução: `npm run test:a11y`. Fixture independente: `playground/a11y.html?component=Modal`; há parâmetros para opções disabled, datas fixas, intervalos e múltiplas paginações. Evidências: `artifacts/a11y-results.json`, `artifacts/invariants/` e [resumo preservado](qualidade/resultado.json).

Decisões de duração do Snackbar, modalidade dos popovers e contrato de painéis das Tabs estão em [pendencias.md](pendencias.md).
