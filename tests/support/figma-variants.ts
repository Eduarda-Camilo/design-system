/**
 * Inventário das variantes dos componentes no Figma (Design System DN, KDg6yfY533rksuzdYeYnmm).
 * Cada grupo = uma captura do conjunto de componentes (docs/<componente>/figma/*.png, escala 1) + as caixas das variantes
 * (posição relativa ao nó capturado), lidas via Plugin API. Formato da linha: `nome da variante|x|y|largura|altura`.
 * O id do nó capturado está no nome do PNG (ex.: 6034-960 = 6034:960). A cloud/outras threads podem reutilizar estas capturas.
 */
export interface VariantGroup {
  /** chave estável: componente:tema */
  key: string;
  /** captura do Figma, relativa à raiz do projeto */
  png: string;
  /** nó do Figma capturado */
  node: string;
  /** linhas `nome|x|y|w|h` */
  lines: string;
}

export const VARIANTS: VariantGroup[] = [
  {
    key: 'toggle:light', png: 'docs/toggle/figma/6034-960-light.png', node: '6034:960',
    lines: `Size=XS, State=Default, Switched=false|29|125|38|20
Size=LG, State=Default, Switched=false|21|21|54|28
Size=XS, State=Hover, Switched=false|107|125|38|20
Size=LG, State=Hover, Switched=false|99|21|54|28
Size=XS, State=Disabled, Switched=false|185|125|38|20
Size=LG, State=Disabled, Switched=false|177|21|54|28
Size=XS, State=Default, Switched=true|29|169|38|20
Size=LG, State=Default, Switched=true|21|73|54|28
Size=XS, State=Hover, Switched=true|107|169|38|20
Size=LG, State=Hover, Switched=true|99|73|54|28
Size=XS, State=Disabled, Switched=true|185|169|38|20
Size=LG, State=Disabled, Switched=true|177|73|54|28`,
  },
  {
    key: 'progress-bar:light', png: 'docs/progress-bar/figma/18641-699-light.png', node: '18641:699',
    lines: `Variant=Variante 1|20|20|298|32
Variant=Variante 2|20|72|298|42`,
  },
  ...(['light', 'dark'] as const).map((theme): VariantGroup => ({
    key: `badge:${theme}`, node: theme === 'light' ? '5920:3299' : '24970:427',
    png: theme === 'light' ? 'docs/badge/figma/5920-3299-light.png' : 'docs/badge/figma/24970-427-dark.png',
    lines: `Variant=Error, Number=On|20|20|22|22
Variant=Warning, Number=On|20|66|22|22
Variant=Info, Number=On|20|112|22|22
Variant=Sucess, Number=On|20|158|22|22
Variant=Disable, Number=On|20|204|22|22
Variant=Disable, Number=Off|106|211|8|8
Variant=Sucess, Number=Off|106|162|8|8
Variant=Info, Number=Off|106|119|8|8
Variant=Warning, Number=Off|106|73|8|8
Variant=Error, Number=Off|106|27|8|8`,
  })),
  ...(['light', 'dark'] as const).map((theme): VariantGroup => ({
    key: `tooltip:${theme}`, node: theme === 'light' ? '6034:1213' : '27585:6395',
    png: theme === 'light' ? 'docs/tooltip/figma/6034-1213-light.png' : 'docs/tooltip/figma/27585-6395-dark.png',
    lines: `Variant=Bottom Center|155|26|99|38
Variant=Default|155|146|99|34
Variant=Bottom Left|28|26|99|38
Variant=Top Left|28|262|99|38
Variant=Top Right|280|262|99|38
Variant=Bottom Right|280|26|99|38
Variant=Left Top|278|88|103|34
Variant=Right Top|26|88|103|34
Variant=Right Bottom|26|204|103|34
Variant=Left Bottom|278|204|103|34
Variant=Top Center|155|262|99|38
Variant=Left Center|278|146|103|34
Variant=Right Center|26|146|103|34`,
  })),
  {
    key: 'logo:light', png: 'docs/logo/figma/16717-417-light.png', node: '16717:417',
    lines: `Size=Large|20|131|124|32
Size=Medium|189|135|95|24
Size=Small|329|139|73|17`,
  },
  {
    key: 'number-button:light', png: 'docs/number-button/figma/14662-31020-light.png', node: '14662:31020',
    lines: `Tamanho=LG, State=Default|20|0|87|30
Tamanho=MD, State=Default|20|188|83|28
Tamanho=SM, State=Default|20|379|80|24
Tamanho=XS, State=Default|20|567|77|20
Tamanho=LG, State=Hover|20|46|87|30
Tamanho=MD, State=Hover|20|241|83|28
Tamanho=SM, State=Hover|20|433|80|24
Tamanho=XS, State=Hover|20|618|77|20
Tamanho=LG, State=Disable|20|97|87|30
Tamanho=MD, State=Disable|20|294|83|28
Tamanho=SM, State=Disable|20|488|80|24
Tamanho=XS, State=Disable|20|669|77|20`,
  },
  ...(['light', 'dark'] as const).map((theme): VariantGroup => ({
    key: `search:${theme}`, node: theme === 'light' ? '6110:532' : '27441:915',
    png: theme === 'light' ? 'docs/search/figma/6110-532-light.png' : 'docs/search/figma/27441-915-dark.png',
    lines: `Size=LG, State=Default|21|20|180|80
Size=MD, State=Default|21|169|180|72
Size=XS, State=Default|21|443|180|56
Size=SM, State=Default|21|310|180|64
Size=LG, State=Disable|633|20|180|80
Size=MD, State=Disable|633|169|180|72
Size=XS, State=Disable|633|444|180|56
Size=SM, State=Disable|633|310|180|64
Size=LG, State=Focus|225|20|180|80
Size=MD, State=Focus|225|169|180|72
Size=XS, State=Focus|225|444|180|56
Size=SM, State=Focus|225|310|180|64
Size=LG, State=Typing|429|20|180|80
Size=MD, State=Typing|429|169|180|72
Size=XS, State=Typing|429|444|180|56
Size=SM, State=Typing|429|310|180|64`,
  })),
  ...(['light', 'dark'] as const).map((theme): VariantGroup => ({
    key: `textarea:${theme}`, node: theme === 'light' ? '6110:467' : '27441:855',
    png: theme === 'light' ? 'docs/textarea/figma/6110-467-light.png' : 'docs/textarea/figma/27441-855-dark.png',
    lines: `State=Default|20|20|196|124
State=Active|240|20|196|124
State=Typing|460|20|196|124
State=Error|884|20|180|120
State=Disable|680|20|180|102`,
  })),
  // Pagination: claro 5223:314, escuro 27622:295 (instância). Página atual = 1 (`‹ [1] 2 3 4 5 … 10 ›`).
  { key: 'pagination:dark', png: 'docs/pagination/figma/27622-295-dark.png', node: '27622:295', lines: 'Pagination|0|0|462|26' },
  { key: 'pagination:light', png: 'docs/pagination/figma/5223-314-light.png', node: '5223:314', lines: 'Pagination|0|0|462|26' },
  ...(['light', 'dark'] as const).map((theme): VariantGroup => ({
    key: `calendar:${theme}`, node: theme === 'light' ? '12694:2578' : '27460:1478',
    png: theme === 'light' ? 'docs/calendar/figma/12694-2578-light.png' : 'docs/calendar/figma/27460-1478-dark.png',
    lines: `Variants=Month|20|20|276|290
Variants=Months|664|68|316|194
Variants=Years|1008|68|316|194`,
  })),
];
