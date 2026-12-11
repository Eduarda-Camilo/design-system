# Qualidade e limites da entrega — 10/12/2026

O lint terminou com **0 erros e 52 avisos**. Os avisos anteriores permanecem visíveis: imports/variáveis sem uso, interfaces vazias, whitespace irregular e any em código/harness recebido. Arquivos novos têm regras de erro; não foi usado autofix generalizado nos componentes. Detalhamento por arquivo em [qualidade/resultado.json](qualidade/resultado.json).

TypeScript principal 7.0.2 permanece com **strict: true**, passando no projeto, tooling, consumidores ESM/CJS e nos 111 exemplos dos READMEs. ESLint 10/typescript-eslint 8.75 e seu parser TypeScript 5.9 ficam em tools/quality, sem rebaixar o compilador principal. A opção adicional noUncheckedIndexedAccess foi avaliada e não ativada: **116 diagnósticos** ainda exigem trabalho fora das correções restritas de foco/ARIA. O relatório detalhado é `artifacts/noUncheckedIndexedAccess.txt`.

Storybook 11 compilou: **926/926 stories** renderizaram sem erros de execução. São 111 exports, temas claro/escuro, variantes e estados. Reutiliza os componentes, tokens e CSS canônicos. A verificação é de renderização, não certificação de comportamento de todas as combinações. Há README curto por export, props completas geradas dos tipos e 380 tokens documentados. `npm run docs:check` compila os 111 exemplos reais.

Cinco testes de empacotamento passaram; as 59 entradas ESM/CJS e os tipos NodeNext foram conferidos. **119 limites de tamanho, 0 excedidos**. A medição inclui chunks ESM transitivos e CSS, sem React/peers externos. A fonte completa de símbolos foi mantida para aceitar ligaduras dinâmicas. A alternativa de CSS por componente importa base.css somente uma vez.

Os **59 testes axe/teclado/ARIA passaram antes e depois da limpeza**. A CI executa build, lint, tipos, exemplos, empacotamento, consumo e acessibilidade, excluindo os testes visuais recebidos. Os YAML foram analisados localmente; ainda não houve execução remota no GitHub.

Changesets reconheceu o plano minor 0.2.0 → 0.3.0, com changelog e sincronização das camadas. A versão não foi aplicada e nada foi publicado. O workflow por tag exige integração GitHub, escopo npm, token e NPM_PUBLISH_ENABLED. Veja [PUBLICACAO.md](PUBLICACAO.md).

O Icon inline isolado ainda tem uma limitação visual de dimensionamento registrada em [EMPACOTAMENTO.md](EMPACOTAMENTO.md). As decisões de produto e a auditoria de nomes de props estão em [pendencias.md](pendencias.md) e [API-CONSISTENCIA.md](API-CONSISTENCIA.md). Nenhuma API foi renomeada.
