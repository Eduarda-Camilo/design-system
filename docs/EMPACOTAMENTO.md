# Validação externa do pacote — 10/12/2026

O `.tgz` foi instalado por npm em um app Vite novo, **fora da pasta do projeto**:

`C:/Users/eduarda.camilo/.codex/visualizations/2026/12/09/01a25ccd-94f3-76a3-ac56-8117db4dc7b2/dn-package-consumer`

O app tem suas próprias dependências. As resoluções de React, React DOM, Vite e `@eduarda.camilo/design-system` foram verificadas dentro do `node_modules` externo. O pacote foi extraído do arquivo local, sem symlink para os fontes nem alias do projeto.

```jsx
import { Button, Modal, Card, Icon } from '@eduarda.camilo/design-system';
import '@eduarda.camilo/design-system/styles.css';
```

## Resultado

- Instalação e build do app Vite passaram.
- Button, Modal, Card e Icon renderizaram no Chrome headless.
- Open Sans e Material Symbols Rounded carregaram pelo CSS do pacote, sem import de fontes, CDN, configuração do consumidor ou pedidos a serviços externos.
- O ícone `settings` renderizou como ligadura de 24 px em uma barra flex comum.
- Modal abriu, foi nomeado corretamente e fechou com Escape.
- Nenhum erro de execução no navegador.

Há **uma limitação do componente a revisar**: o Icon como elemento inline isolado não respeita a largura/altura informadas, porque seu invólucro não define display para esse contexto. A mesma instância mede 24 px em flex, mas o teste inline ocupou 1036 px. O CSS canônico e o componente não foram alterados na etapa de empacotamento. Isso é uma questão de layout do Icon, não de carregamento da fonte; ficou registrada em `docs/pendencias.md`.

Evidências: `artifacts/external-consumer-result.json` (resoluções, fontes, larguras e erros) e `artifacts/external-consumer.png`. Reprodução: `node scripts/external-consumer.mjs verify <pasta-externa>`.

Nenhum componente, token ou teste visual foi modificado para corrigir o empacotamento. Após as alterações autorizadas de ARIA/foco/rótulos e a limpeza, o pacote foi novamente construído, empacotado, reinstalado no app externo e conferido no Chrome. O build externo e todos os cenários acima passaram novamente; a limitação visual do Icon inline permaneceu registrada.

O arquivo instalado foi `artifacts/eduarda.camilo-design-system-0.2.0.tgz` (versão de trabalho; plano de release minor ainda não aplicado). A reinstalação removeu somente `node_modules/@eduarda.camilo/design-system` dentro do app externo, após validar o caminho absoluto e a ausência de symlink. Logs finais: `artifacts/external-install.log` e `artifacts/external-build.log`.
