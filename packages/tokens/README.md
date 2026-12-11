# @eduarda.camilo/design-tokens

CSS custom properties, JSON e SCSS gerados pelo mesmo Style Dictionary do projeto, sem React.

```css
@import '@eduarda.camilo/design-tokens/css/primitives.css';
@import '@eduarda.camilo/design-tokens/css/tokens-light.css';
@import '@eduarda.camilo/design-tokens/css/tokens-dark.css';
@import '@eduarda.camilo/design-tokens/css/size.css';
@import '@eduarda.camilo/design-tokens/css/typography.css';
```

Use `data-theme="dark"` para o tema escuro. Não inclui fontes ou estilos dos componentes.

Na raiz, rode `npm run build`; depois `npm pack ./packages/tokens`. Instale o `.tgz` local enquanto não houver publicação.
