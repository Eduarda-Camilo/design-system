import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { projectRoot } from './library-entries.mjs';

const report = JSON.parse(readFileSync(resolve(projectRoot, 'docs/qualidade/resultado.json'), 'utf8'));
const { accessibility: a, cleanup: c, lint, strict, storybook: s } = report;
assert.equal(a.failed, 0);
assert.equal(c.before.expected, a.passed);
assert.equal(c.after.expected, a.passed);
assert.equal(c.before.unexpected + c.after.unexpected, 0);
assert.deepEqual(c.comparison.differences, []);
assert.deepEqual(c.pixels.differences, []);
assert.deepEqual(s.failures, []);
const write = (name, content) =>
  writeFileSync(resolve(projectRoot, 'docs', name), content.trim().replace(/\n{3,}/g, '\n\n') + '\n');
const title = (text) => `# ${text} — 10/12/2026\n\n`;
const isolation =
  'Trabalho realizado em `.codex-preparacao/pacote`, branch `codex/etapas-1-a-5`. Os fontes do projeto original continuam separados do trabalho do Codex para permitir o trabalho simultâneo do Claude.';

write(
  'ACESSIBILIDADE.md',
  title('Acessibilidade e teclado') +
    `
Resultado final: **${a.passed} testes passaram, ${a.failed} falhas e ${a.skipped} ignorados**: 34 varreduras axe (17 componentes × claro/escuro) e 25 cenários de teclado/ARIA. Os nove componentes solicitados estão cobertos. As regras WCAG 2 A/AA e 2.1 AA selecionadas passaram; isso não certifica acessibilidade integral.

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

Reprodução: \`npm run test:a11y\`. Fixture independente: \`playground/a11y.html?component=Modal\`; há parâmetros para opções disabled, datas fixas, intervalos e múltiplas paginações. Evidências: \`artifacts/a11y-results.json\`, \`artifacts/invariants/\` e [resumo preservado](qualidade/resultado.json).

Decisões de duração do Snackbar, modalidade dos popovers e contrato de painéis das Tabs estão em [pendencias.md](pendencias.md).
`,
);

write(
  'LIMPEZA.md',
  title('Limpeza verificada') +
    `
${isolation}

Foram removidos nesta rodada **${c.removed.files.length} arquivos**: 19 folhas CSS legadas e o teste obsoleto de símbolos, que continha apenas test.skip. A pesquisa de dependências executáveis não encontrou referências; comentários históricos não são imports. Nenhuma pasta realmente vazia permaneceu em components (${c.removed.emptyDirectories.length} remoções).

${c.removed.files.map((file) => '- `' + file + '`').join('\n')}

Os três stubs já removidos na preparação anterior continuam removidos: \`src/icons/symbols.tsx\` (export vazio), \`scripts/gen-symbols.mjs\` (comentário de obsolescência) e \`scripts/symbol-names.txt\` (vazio).

Capturas, inventários e documentos usados pela suíte Figma foram preservados por serem dependências ativas. O CSS canônico de ProgressBar contém uma referência histórica ao backup em comentário; o comentário foi mantido para preservar o arquivo ativo byte a byte.

| Verificação | Antes | Depois |
| --- | --- | --- |
| npm run build | Passou | Passou |
| Testes axe/teclado/ARIA | ${c.before.expected} passaram, 0 falhas | ${c.after.expected} passaram, 0 falhas |
| Testes de empacotamento | 5 passaram | 5 passaram |
| Tipos do consumidor ESM/CJS | Passaram | Passaram |
| Arquivos protegidos e build | Referência de ${c.comparison.files} arquivos | Todos idênticos byte a byte |
| Capturas claro/escuro | ${c.pixels.cases} referências | Zero diferenças de pixels/dimensões |

Não houve mudança observada no build, comportamento ou nas capturas verificadas. A suíte visual Figma recebida e seus orçamentos não foram alterados nem reexecutados integralmente.

Evidências: \`artifacts/cleanup-*.json\`, logs \`cleanup-before-*.log\`/\`cleanup-after-*.log\` e \`artifacts/invariants/after-cleanup/comparison.json\`. O inventário e a validação de caminhos estão em \`scripts/cleanup-project.mjs\`; ele usa remoções de arquivos individuais, sem delete recursivo da árvore de componentes.
`,
);

write(
  'QUALIDADE.md',
  title('Qualidade e limites da entrega') +
    `
O lint terminou com **${lint.errors} erros e ${lint.warnings} avisos**. Os avisos anteriores permanecem visíveis: imports/variáveis sem uso, interfaces vazias, whitespace irregular e any em código/harness recebido. Arquivos novos têm regras de erro; não foi usado autofix generalizado nos componentes. Detalhamento por arquivo em [qualidade/resultado.json](qualidade/resultado.json).

TypeScript principal 7.0.2 permanece com **strict: true**, passando no projeto, tooling, consumidores ESM/CJS e nos 111 exemplos dos READMEs. ESLint 10/typescript-eslint 8.75 e seu parser TypeScript 5.9 ficam em tools/quality, sem rebaixar o compilador principal. A opção adicional noUncheckedIndexedAccess foi avaliada e não ativada: **${strict.errors} diagnósticos** ainda exigem trabalho fora das correções restritas de foco/ARIA. O relatório detalhado é \`artifacts/noUncheckedIndexedAccess.txt\`.

Storybook 11 compilou: **${s.passed}/${s.total} stories** renderizaram sem erros de execução. São 111 exports, temas claro/escuro, variantes e estados. Reutiliza os componentes, tokens e CSS canônicos. A verificação é de renderização, não certificação de comportamento de todas as combinações. Há README curto por export, props completas geradas dos tipos e 380 tokens documentados. \`npm run docs:check\` compila os 111 exemplos reais.

Cinco testes de empacotamento passaram; as 59 entradas ESM/CJS e os tipos NodeNext foram conferidos. **${report.size.checked} limites de tamanho, ${report.size.exceeded} excedidos**. A medição inclui chunks ESM transitivos e CSS, sem React/peers externos. A fonte completa de símbolos foi mantida para aceitar ligaduras dinâmicas. A alternativa de CSS por componente importa base.css somente uma vez.

Os **${a.passed} testes axe/teclado/ARIA passaram antes e depois da limpeza**. A CI executa build, lint, tipos, exemplos, empacotamento, consumo e acessibilidade, excluindo os testes visuais recebidos. Os YAML foram analisados localmente; ainda não houve execução remota no GitHub.

Changesets reconheceu o plano minor 0.2.0 → 0.3.0, com changelog e sincronização das camadas. A versão não foi aplicada e nada foi publicado. O workflow por tag exige integração GitHub, escopo npm, token e NPM_PUBLISH_ENABLED. Veja [PUBLICACAO.md](PUBLICACAO.md).

O Icon inline isolado ainda tem uma limitação visual de dimensionamento registrada em [EMPACOTAMENTO.md](EMPACOTAMENTO.md). As decisões de produto e a auditoria de nomes de props estão em [pendencias.md](pendencias.md) e [API-CONSISTENCIA.md](API-CONSISTENCIA.md). Nenhuma API foi renomeada.
`,
);

write(
  'VALIDACAO-PACOTE.md',
  title('Validação final') +
    `
Ambiente local: Windows, Node 25.9.0, Vite 8.4.2 e TypeScript 7.0.2. ${isolation}

| Verificação | Resultado |
| --- | --- |
| Build antes/depois da limpeza | Ambos passaram; ${c.comparison.files} arquivos/builds idênticos |
| Empacotamento | 5 testes passaram antes e depois; 59 entradas ESM/CJS com tipos |
| App Vite externo | .tgz final instalado fora do projeto; Button, Modal, Card e Icon; um CSS |
| Fontes e ícones | Open Sans e Material Symbols locais; Icon em flex 24 px; limitação inline documentada |
| Consumidor adicional | Button/Modal/RichTextEditor; CSS completo e por componente, temas e navegador |
| Tipos | strict, tooling, consumidores NodeNext e 111 exemplos passaram |
| Documentação | 111 páginas completas, 111 READMEs curtos e 380 tokens |
| Storybook | Build passou; ${s.passed}/${s.total} stories renderizaram |
| Acessibilidade | 34 axe + 25 teclado/ARIA = ${a.passed} passaram, 0 falhas, 0 ignorados |
| Preservação visual selecionada | 18 capturas antes/depois da acessibilidade e 18 da limpeza sem diferenças |
| Lint | ${lint.errors} erros e ${lint.warnings} avisos existentes |
| Tamanho | ${report.size.checked} verificações, ${report.size.exceeded} excedidos |
| Changesets | Plano minor 0.2.0 → 0.3.0 reconhecido, ainda não aplicado |
| CI e release | Configurados/analisados localmente, sem execução remota/publicação |

Reprodução: \`npm ci\`, \`npm --prefix tools/quality ci\`, \`npm run build\`, \`npm run typecheck\`, \`npm run typecheck:tooling\`, \`npm run lint\`, \`npm run format:check\`, \`npm run test:package\`, \`npm run test:package:types\`, \`npm run test:a11y\` e \`npm run size:check\`.

Documentação: \`npm run docs:generate\`, \`npm run docs:check\`, \`npm run storybook:generate\`, \`npm run storybook:build\` e \`npm run storybook:verify\`. Consumo: \`npm run package:pack\`, \`npm run consumer:install\`, \`npm --prefix examples/consumer run build\` e \`npm run test:package:browser\`. Para o app externo, veja [EMPACOTAMENTO.md](EMPACOTAMENTO.md).

A suíte visual Figma inteira não foi repetida nem modificada; nenhum orçamento foi atualizado. Build de tokens foi executado antes/depois, preservando seus resultados. A acessibilidade alterou somente ARIA, foco e rótulos autorizados. Resumo preservado em [qualidade/resultado.json](qualidade/resultado.json); logs e três .tgz em artifacts/.
`,
);

write(
  'ENTREGA-CODEX.md',
  title('Entrega das etapas 1 a 5') +
    `
${isolation}

1. **Pacote:** .tgz final instalado em app Vite fora do projeto, imports de Button/Modal/Card/Icon e um stylesheet. Build, fontes locais e navegador conferidos. Há uma limitação do Icon inline isolado, que exige alteração visual e ficou registrada em [EMPACOTAMENTO.md](EMPACOTAMENTO.md).
2. **Storybook e documentação:** 111 componentes, ${s.total} stories claro/escuro, variantes/estados e 111 READMEs com props/exemplos compilados, reutilizando os estilos existentes. [Índice](componentes/index.md).
3. **Acessibilidade:** ${a.passed} testes passaram; ARIA, foco e rótulos corrigidos nos nove interativos. 18 capturas selecionadas permaneceram iguais. [Resultados](ACESSIBILIDADE.md) e [decisões de design](pendencias.md).
4. **Qualidade:** ESLint (${lint.errors} erros/${lint.warnings} avisos), TypeScript strict passando, CI sem suíte visual, Changesets/changelog/release por tag e revisão de APIs sem renomear props. [Qualidade](QUALIDADE.md), [APIs](API-CONSISTENCIA.md), [publicação](PUBLICACAO.md).
5. **Limpeza:** 19 CSS legados e teste obsoleto removidos, além dos três stubs já eliminados. Build e testes passaram antes/depois; ${c.comparison.files} arquivos/builds e 18 capturas permaneceram iguais. [Inventário e provas](LIMPEZA.md).

Não houve publicação npm nem execução remota da CI; dependem da integração e credenciais do repositório. Os avisos existentes e a opção adicional noUncheckedIndexedAccess (${strict.errors} diagnósticos, não ativada) estão explicitamente registrados.

Para integrar com o trabalho do Claude, compare commits/arquivos da branch, preservando as alterações simultâneas do projeto original. Não copie a árvore inteira sobre o original. CSS ativo, tokens, testes visuais e orçamentos foram preservados.

Na cópia, \`npm run storybook\` abre o catálogo; \`npm run package:pack\` gera os três .tgz. [Todos os resultados](VALIDACAO-PACOTE.md) · [Arquitetura](ARQUITETURA.md) · [Tokens](TOKENS-GERADOS.md).
`,
);

write(
  'DIAGNOSTICO-PACOTE.md',
  title('Diagnóstico e status') +
    `
${isolation}

O projeto recebido tinha uma entrada ESM, tokens Style Dictionary disponíveis, fontes locais e strict já habilitado. A preparação fornece @eduarda.camilo/design-system com ESM/CJS/tipos/59 entradas, CSS completo e por componente, além de @eduarda.camilo/design-tokens e @eduarda.camilo/design-system-css independentes de React.

As cinco etapas da rodada foram executadas e verificadas. O catálogo tem 111 componentes/${s.total} stories e 111 exemplos de README compilados. Os ${a.passed} testes de acessibilidade e cinco de empacotamento passaram antes/depois da limpeza. Os quatro defeitos de teclado encontrados na primeira auditoria foram corrigidos após autorização explícita, somente em foco/ARIA/rótulos.

Continuam registrados: dimensão do Icon inline isolado, decisões de produto, ${lint.warnings} avisos de lint, ${strict.errors} diagnósticos da opção adicional noUncheckedIndexedAccess, configuração externa de CI/publicação. Nenhuma API foi renomeada. As falhas históricas do Card foram guardadas para o Claude; esta rodada não reavaliou nem corrigiu o visual do Card.

[Entrega](ENTREGA-CODEX.md) · [Validação](VALIDACAO-PACOTE.md) · [Empacotamento externo](EMPACOTAMENTO.md) · [Pendências](pendencias.md).
`,
);
console.log('Seis relatórios atualizados a partir das evidências finais.');
