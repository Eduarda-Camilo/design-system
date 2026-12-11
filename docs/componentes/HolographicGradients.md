# HolographicGradients

Holographic Gradients (Figma 843:11521, protótipo 6191:509): fundo Neutral 50 com 6 manchas desfocadas (3 Secondary Overlay e 3 Primary Overlay)
em 4 cenas (Home Gradient 1–4) que se alternam em dissolve de 1,5s no laço do protótipo. O conteúdo (`children`), como o Footer, fica por cima.

Fonte: [src/components/HolographicGradients/HolographicGradients.tsx](../../src/components/HolographicGradients/HolographicGradients.tsx). Gerado a partir dos tipos; não edite esta tabela manualmente.

## Uso

```tsx
import '@eduarda.camilo/design-system/styles.css';
import { HolographicGradients } from '@eduarda.camilo/design-system/holographic-gradients';
```

Exemplos executáveis e variantes em [Storybook](../../stories/generated/HolographicGradients.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.

## Props próprias e herdadas do DS

Atributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.

| Prop | Obrigatória | Tipo / variantes | Descrição |
| --- | --- | --- | --- |
| `static` | Não | `boolean \| undefined` | Sem animação: fica na primeira cena (também é o que acontece com prefers-reduced-motion). |
| `duration` | Não | `number \| undefined` | Duração em segundos de um ciclo completo das 4 cenas. Padrão 9,2 (protótipo do Figma: 0,8s parada + 1,5s de dissolve por cena). |
| `size` | Não | `"desktop" \| "notebook" \| "tablet" \| "mobile" \| "mobile-360" \| undefined` | Tamanho do quadro do Figma em que as manchas foram desenhadas (a composição muda): `desktop` 1920×1080, `notebook` 1440×1024, `tablet` 1280×800, `mobile` 375×812, `mobile-360` 360×640. Tudo escala com a largura. |
| `blur` | Não | `number \| undefined` | Desfoque das manchas em px no desenho do quadro (Figma: layer blur 500 = CSS 250 no Desktop; 359,6 no Notebook/Tablet; 210,3 no Mobile). Padrão: o do Figma para o tamanho. Escala com a largura. |
| `intensity` | Não | `"default" \| "soft" \| undefined` | `default`: Overlay 300 (componente do Figma); `soft`: Overlay 100 (instância da Capa 6220:377). |

## Estados e acessibilidade

Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.
