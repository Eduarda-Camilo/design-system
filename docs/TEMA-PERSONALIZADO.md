# Usar o pacote publicado com cores próprias

Este guia mostra como um projeto que instala `@eduarda.camilo/design-system` pode trocar as cores (por exemplo, de laranja para azul) **sem editar o pacote nem os componentes**. Um modelo pronto está em [`tema-azul.css`](tema-azul.css).

## Como funciona

- Todas as cores dos componentes vêm de variáveis CSS (`var(--...)`). O pacote declara essas variáveis em `:root` / `[data-theme='light']` (claro) e `[data-theme='dark']` (escuro).
- Para trocar uma cor, o projeto consumidor **declara a mesma variável depois do CSS do pacote**. Como os seletores são os mesmos e o arquivo dele vem depois, o valor dele vence.
- **Atenção:** os tokens semânticos (`--Background-Primary-Primary-700` etc.) têm o valor escrito direto (hex), eles **não** apontam para as primitivas. Por isso, trocar só as primitivas (`--Color-Primitives-Primary-*`) não recolore o sistema. É preciso trocar os semânticos (e as primitivas também, pois o gradiente do botão "IA" as usa).

## Passo a passo

1. Instale o pacote publicado no outro projeto:

   ```powershell
   npm install @eduarda.camilo/design-system
   ```

   Se ainda não estiver publicado, instale pelo `.tgz` gerado: `npm install C:\caminho\eduarda.camilo-design-system-0.2.0.tgz`.

2. Copie `docs/tema-azul.css` para o projeto (por exemplo `src/tema-azul.css`) e ajuste os hex se quiser outro azul.

3. No ponto de entrada do app (`main.tsx`), importe o CSS do pacote **primeiro** e o tema **depois**:

   ```tsx
   import '@eduarda.camilo/design-system/styles.css';
   import './tema-azul.css';
   import { Button } from '@eduarda.camilo/design-system';
   ```

4. Defina o tema claro ou escuro no `<html>`: `document.documentElement.setAttribute('data-theme', 'dark')` (ou `'light'`). O tema azul tem um bloco para cada um.

5. Confira em claro e escuro: botões (padrão, hover, clique, desabilitado), foco, seleção, Tabs, Calendar, Tag, ProgressBar, Toggle, Checkbox e Radio.

### Aplicar só em uma parte da tela (opcional)

Declare as variáveis em uma classe em vez de `:root`. Elas valem para tudo que estiver dentro dela:

```css
.area-azul { --Background-Primary-Primary-700: #1D4ED8; /* ...demais variáveis */ }
```

### Pacote só de tokens (opcional)

Quem não usa React pode instalar `@eduarda.camilo/design-tokens` (CSS, JSON e SCSS) e `@eduarda.camilo/design-system-css` (CSS dos componentes) e fazer o mesmo override. Esses dois pacotes só existem na versão integrada com o pacote do Codex.

## Variáveis de cor que podem ser sobrescritas

Nomes exatamente como estão em `dist/css/tokens-light.css` e `tokens-dark.css`. Valor atual no tema claro entre parênteses.

**Cor primária (marca, hoje laranja)**

| Uso | Variáveis |
| --- | --- |
| Fundo: padrão, hover, clique | `--Background-Primary-Primary-700` (#BF340F), `--Background-Primary-Primary-600` (#E84910), `--Background-Primary-Primary-800` (#982B14) |
| Fundo: tons claros | `--Background-Primary-Primary-300` (#FBB076), `--Background-Primary-Primary-500` (#F5631A) |
| Camadas translúcidas (hover/seleção) | `--Background-Primary-Overlay-Primary-Overlay-50`, `-100`, `-300`, `-400` (laranja com transparência) |
| Texto de destaque | `--Text-Primary-Primary-600`, `-700`, `-750`, `-800` |
| Ícones | `--Icon-Primary-Primary-600`, `-700`, `-750`, `-800` |
| Bordas e foco | `--Stroke-Primary-Primary-100`, `-200`, `-400`, `-600`, `-700`, `-800` |
| Sombra tingida | `--Shadow-Primary-Overlay-Primary` |
| Gráficos | `--Dashboard-Primary-Primary-200`, `-300`, `-400`, `-500`, `-600`, `-900`, `--Dashboard-Primary-Overlay-Primary-Overlay-600` |
| Marca | `--Brand-Accent` (#E84910 no claro, #FFFFFF no escuro), `--Brand-Text` (#164194) |
| Primitivas (gradiente do botão "IA") | `--Color-Primitives-Primary-50` a `-950` |

**Cor secundária (azul-marinho já existente)**: `--Background-Secondary-Secondary-500`, `--Background-Secondary-Overlay-Secondary-Overlay-50`, `-100`, `-300`, `-400`, `--Icon-Secondary-Secondary-900`, `--Shadow-Secondary-Overlay-Secondary-Overlay-300`, primitivas `--Color-Primitives-Secondary-50` a `-950`.

**Texto**: `--Text-Neutral-Neutral-50`, `-500`, `-700`, `-800`, `-900` (texto padrão), `-950`, `--Text-Neutral-Light`, `--Text-Neutral-Dark`.

**Superfícies (fundos)**: `--BG0`, `--Background-Neutral-Light`, `--Background-Neutral-Neutral-50`, `-100`, `-150`, e as camadas `--Background-Neutral-Overlay-Neutral-Overlay-50` a `-900`.

**Bordas**: `--Stroke-Neutral-Neutral-50`, `-150`, `-200`, `-300`, `-400`, `-500`, `-700`, `-900`, `-950` e `--Stroke-Neutral-Overlay-Neutral-Overlay-50`, `-100`, `-200`, `-500`, `-600`.

**Ícones neutros**: `--Icon-Neutral-Neutral-500`, `-700`, `-800`, `-900`, `--Icon-Neutral-Light`.

**Feedback (sucesso, perigo, aviso, informação)**

| Tipo | Fundo | Texto | Borda | Ícone |
| --- | --- | --- | --- | --- |
| Perigo | `--Background-Semantic-Danger-Danger-600` | `--Text-Semantic-Danger-Danger-700` | `--Stroke-Semantic-Danger-Danger-700` | `--Icon-Semantic-Danger-Danger-700` |
| Sucesso | `--Background-Semantic-Sucess-Sucess-700` | `--Text-Semantic-Sucess-Sucess-700` | `--Stroke-Semantic-Sucess-Sucess-700` | `--Icon-Semantic-Sucess-Sucess-700` |
| Informação | `--Background-Semantic-Info-Info-600` | `--Text-Semantic-Info-Info-700` | n/d | `--Icon-Semantic-Info-Info-700` |
| Aviso | `--Background-Semantic-Warning-Warning-600` | `--Text-Semantic-Warning-Warning-700` | n/d | `--Icon-Semantic-Warning-Warning-700` |

Camadas translúcidas de feedback: `--Background-Semantic-Overlay-<Tipo>-<Tipo>-Overlay-100` e `--Shadow-Semantic-Overlay-<Tipo>-<Tipo>-Overlay-300` (os nomes mantêm a grafia "Sucess" do Figma).

## O que pode não acompanhar o tema

- **Holographic Gradients** e alguns **gráficos do Data Viz** usam cores próprias do Figma. Revise-os visualmente depois de trocar o tema.
- **Mapa** (`--Map-*`) usa cores fixas de mapa; normalmente não se troca.
- O **tema escuro** do azul precisa de valores próprios (o modelo traz); se você só trocar o bloco claro, o escuro continua laranja.
- Revise o **contraste** do texto branco sobre o azul (o modelo usa 700 e 800, com 5,2:1 ou mais).

## Lista de conferência

- [ ] CSS do pacote importado antes do tema.
- [ ] Os dois blocos (claro e escuro) estão no seu arquivo de tema.
- [ ] Nenhum `--Color-Primitives-Primary-*` ficou de fora (botão "IA").
- [ ] Verificado em claro e escuro: botão, foco, seleção, Tabs, Calendar, Tag, ProgressBar, Toggle, Checkbox/Radio.

## Tema "habilita" (`tema-habilita.css`)

Gerado a partir dos tokens exportados do Figma (Light Mode, Dark Mode e Primitivas). Compara com os valores do tema padrão e traz só o que mudou. O tema padrão (laranja) não foi alterado.

```tsx
import '@eduarda.camilo/design-system/styles.css';
import './tema-habilita.css'; // depois do CSS do pacote
```

**O que muda:** a família Primary vira azul (600 = #105DAE, 700 = #123F7E, 800 = #0F2352, 500 = #007AC8 etc.) e a Secondary vira laranja; os overlays primário e secundário acompanham. Foram sobrescritas 42 primitivas, 40 variáveis do tema claro e 31 do escuro. Neutros e feedback não mudaram (exceto `--Shadow-Semantic-Overlay-Warning-Warning-Overlay-300`, que no Figma agora é laranja-aviso #F976074d).

**Holographic Gradients:** o componente já lê as cores por `--holo-fill-sec` e `--holo-fill-pri` (padrão: Secondary Overlay 300 e Primary Overlay 300), então não foi preciso mexer nele. O `tema-habilita.css` redefine `.holo { --holo-fill-sec: var(--Overlay-Info-300) }` e `.holo--soft` com `--Overlay-Info-100`. Sem o tema, o visual é o mesmo de antes. Para usar outra cor em qualquer tema, redefina essas duas variáveis em `.holo`.

**Valores do JSON sem variável no pacote** (existem no Figma, mas o CSS atual não os gera, então nada a sobrescrever): primitivas `Color-Primitives-Áreas-Eixo-01..10` (300/400/500/700) e `Overlay-Áreas-Eixo-01..10` (50/400), e `Icon-Áreas-Eixo-01..10-900` nos dois temas. Não conferi esses valores com os de antes, porque não há variável para comparar; se o Area Icon usa outras variáveis, me avise os nomes.

**Testado** num app Vite fora do projeto, com o `.tgz`: sem o tema, botão = rgb(191,52,15) (laranja); com o tema, rgb(18,63,126) (azul), claro e escuro; blobs do holográfico passam de Secondary Overlay 300 para Overlay Info 300, e a variante soft para Overlay Info 100; sem erros no console.

### Usar o tema-habilita direto do pacote

O tema também vai dentro dos pacotes npm, como import opcional (o tema laranja padrão continua igual sem ele):

```tsx
import '@eduarda.camilo/design-system/styles.css';
import '@eduarda.camilo/design-system/tema-habilita.css'; // depois do CSS do pacote
```

Quem usa só CSS: `@eduarda.camilo/design-system-css/styles.css` e depois `@eduarda.camilo/design-system-css/tema-habilita.css`. O fonte fica em `themes/tema-habilita.css` no repositório.
