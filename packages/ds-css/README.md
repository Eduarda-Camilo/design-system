# @eduarda.camilo/design-system-css

```ts
import '@eduarda.camilo/design-system-css/styles.css';
```

Inclui classes canônicas, tokens claro/escuro, Open Sans e Material Symbols Rounded 300. Sem React em runtime. O adaptador implementa marcação, classes, estados, comportamento e acessibilidade; importar CSS sozinho não cria componentes.

Como alternativa ao CSS completo, importe `@eduarda.camilo/design-system-css/base.css` uma vez e `@eduarda.camilo/design-system-css/button/styles.css`, `@eduarda.camilo/design-system-css/modal/styles.css` etc. Cada entrada inclui o CSS de suas dependências transitivas, sem duplicar as fontes na base.

Na raiz, rode `npm run build`; depois `npm pack ./packages/ds-css`. O CSS completo é o mesmo de `@eduarda.camilo/design-system/styles.css`; escolha apenas um no app.
