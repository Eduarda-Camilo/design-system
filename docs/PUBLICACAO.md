# Versionamento e publicação

## Fluxo local

1. Registre uma alteração com `npm run changeset`.
2. No momento da release, execute `npm run version:packages`: Changesets atualiza a versão/changelog do pacote React, e o script sincroniza as versões de tokens e CSS. As camadas seguem a mesma versão nesta organização sem workspaces.
3. Revise e registre as versões/changelogs e o lockfile.
4. Após integrar no repositório GitHub, crie uma tag `v<versão>` que coincida exatamente com `package.json`.

Há um changeset minor pendente. A versão de trabalho continua 0.2.0; não foi consumido o changeset nem realizada publicação.

## Pré-requisitos externos

O workflow `release.yml` só habilita o job quando a variável de repositório `NPM_PUBLISH_ENABLED` for `true`. É necessário configurar `NPM_TOKEN`, ter acesso ao escopo `@dn` e confirmar os nomes/acesso restrito dos três pacotes. Nenhum segredo foi criado ou lido nesta tarefa.

O script de publicação valida CI, variável de habilitação, tag e versão dos três artefatos. Publica tokens, CSS e React, nessa ordem. Uma falha interrompe a sequência; o npm não oferece transação atômica entre três pacotes. Uma tentativa posterior deve revisar quais versões já foram publicadas.

CI e release executam os testes de acessibilidade sem marcar defeitos como sucesso. Os 59 testes passaram localmente após as correções autorizadas; a execução remota só acontecerá quando as configurações forem integradas no GitHub. Os workflows excluem a suíte visual Figma.

## Build e artefatos

`npm run build` usa o Style Dictionary original, gera a biblioteca e as camadas. `npm run package:pack` gera os três `.tgz` e o relatório de tamanho/integridade em `artifacts/pack-result.json`.

`npm run consumer:install` reinstala apenas a cópia do pacote dentro do app de teste para validar o `.tgz` recém-gerado. O app de teste usa `npm install --package-lock=false` para não reaproveitar a integridade de um arquivo local antigo com o mesmo nome/versão.

O projeto original continua sem alterações de empacotamento; os workflows só terão efeito quando esta cópia for integrada a um repositório GitHub. A branch `main` local é uma referência ao snapshot inicial para permitir a auditoria do Changesets, não uma integração do trabalho.
