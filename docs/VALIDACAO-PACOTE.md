# Validação final — 10/12/2026

Ambiente local: Windows, Node 25.9.0, Vite 8.4.2 e TypeScript 7.0.2. Trabalho realizado em `.codex-preparacao/pacote`, branch `codex/etapas-1-a-5`. Os fontes do projeto original continuam separados do trabalho do Codex para permitir o trabalho simultâneo do Claude.

| Verificação | Resultado |
| --- | --- |
| Build antes/depois da limpeza | Ambos passaram; 807 arquivos/builds idênticos |
| Empacotamento | 5 testes passaram antes e depois; 59 entradas ESM/CJS com tipos |
| App Vite externo | .tgz final instalado fora do projeto; Button, Modal, Card e Icon; um CSS |
| Fontes e ícones | Open Sans e Material Symbols locais; Icon em flex 24 px; limitação inline documentada |
| Consumidor adicional | Button/Modal/RichTextEditor; CSS completo e por componente, temas e navegador |
| Tipos | strict, tooling, consumidores NodeNext e 111 exemplos passaram |
| Documentação | 111 páginas completas, 111 READMEs curtos e 380 tokens |
| Storybook | Build passou; 926/926 stories renderizaram |
| Acessibilidade | 34 axe + 25 teclado/ARIA = 59 passaram, 0 falhas, 0 ignorados |
| Preservação visual selecionada | 18 capturas antes/depois da acessibilidade e 18 da limpeza sem diferenças |
| Lint | 0 erros e 52 avisos existentes |
| Tamanho | 119 verificações, 0 excedidos |
| Changesets | Plano minor 0.2.0 → 0.3.0 reconhecido, ainda não aplicado |
| CI e release | Configurados/analisados localmente, sem execução remota/publicação |

Reprodução: `npm ci`, `npm --prefix tools/quality ci`, `npm run build`, `npm run typecheck`, `npm run typecheck:tooling`, `npm run lint`, `npm run format:check`, `npm run test:package`, `npm run test:package:types`, `npm run test:a11y` e `npm run size:check`.

Documentação: `npm run docs:generate`, `npm run docs:check`, `npm run storybook:generate`, `npm run storybook:build` e `npm run storybook:verify`. Consumo: `npm run package:pack`, `npm run consumer:install`, `npm --prefix examples/consumer run build` e `npm run test:package:browser`. Para o app externo, veja [EMPACOTAMENTO.md](EMPACOTAMENTO.md).

A suíte visual Figma inteira não foi repetida nem modificada; nenhum orçamento foi atualizado. Build de tokens foi executado antes/depois, preservando seus resultados. A acessibilidade alterou somente ARIA, foco e rótulos autorizados. Resumo preservado em [qualidade/resultado.json](qualidade/resultado.json); logs e três .tgz em artifacts/.
