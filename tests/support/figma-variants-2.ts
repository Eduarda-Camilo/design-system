/** Inventário (2ª leva) — mesmo formato de figma-variants.ts. */
import type { VariantGroup } from './figma-variants';

const AREA = `Type=COMERCIAL, Size=Medium|20|80|48|48
Type=COMERCIAL, Size=Small|380|80|40|40
Type=GERENCIAL, Size=Medium|20|140|48|48
Type=GERENCIAL, Size=Small|380|140|40|40
Type=INFRAESTRUTURA DE INFORMAÇÃO E COMUNICAÇÃO, Size=Medium|80|140|48|48
Type=INFRAESTRUTURA DE INFORMAÇÃO E COMUNICAÇÃO, Size=Small|440|140|40|40
Type=QUÍMICA, Size=Medium|260|200|48|48
Type=QUÍMICA, Size=Small|620|200|40|40
Type=ELETRÔNICA E AUTOMAÇÃO, Size=Medium|140|200|48|48
Type=ELETRÔNICA E AUTOMAÇÃO, Size=Small|500|200|40|40
Type=METALMECÂNICA, Size=Medium|140|140|48|48
Type=METALMECÂNICA, Size=Small|500|140|40|40
Type=OPERAÇÃO DE TRANSPORTE, Size=Medium|260|80|48|48
Type=OPERAÇÃO DE TRANSPORTE, Size=Small|620|80|40|40
Type=PROTEÇÃO E REABILITAÇÃO DE ECOSISTEMAS, Size=Medium|320|200|48|48
Type=PROTEÇÃO E REABILITAÇÃO DE ECOSISTEMAS, Size=Small|680|200|40|40
Type=AVATAR, Size=Medium|20|260|48|48
Type=AVATAR, Size=Small|380|260|40|40
Type=COMUNICAÇÃO MIDIÁTICA, Size=Medium|140|80|48|48
Type=COMUNICAÇÃO MIDIÁTICA, Size=Small|500|80|40|40
Type=DESENVOLVIMENTO DE SISTEMAS, Size=Medium|80|80|48|48
Type=DESENVOLVIMENTO DE SISTEMAS, Size=Small|440|80|40|40
Type=GESTÃO E PROMOÇÃO DE SAÚDE E BEM-ESTAR, Size=Medium|200|140|48|48
Type=GESTÃO E PROMOÇÃO DE SAÚDE E BEM-ESTAR, Size=Small|560|140|40|40
Type=SEGURANÇA, Size=Medium|80|20|48|48
Type=SEGURANÇA, Size=Small|440|20|40|40
Type=MANUTENÇÃO E OPERAÇÃO, Size=Medium|200|20|48|48
Type=MANUTENÇÃO E OPERAÇÃO, Size=Small|560|20|40|40
Type=MINERAÇÃO E EXTRAÇÃO, Size=Medium|200|200|48|48
Type=MINERAÇÃO E EXTRAÇÃO, Size=Small|560|200|40|40
Type=OPERAÇÕES FINANCEIRAS, Size=Medium|20|200|48|48
Type=OPERAÇÕES FINANCEIRAS, Size=Small|380|200|40|40
Type=TÊXTIL E VESTUÁRIO, Size=Medium|320|80|48|48
Type=TÊXTIL E VESTUÁRIO, Size=Small|680|80|40|40
Type=CONTRUÇÃO E OBRAS, Size=Medium|260|20|48|48
Type=CONTRUÇÃO E OBRAS, Size=Small|620|20|40|40
Type=DESIGN, Size=Medium|140|20|48|48
Type=DESIGN, Size=Small|500|20|40|40
Type=GESTÃO E SEGURANÇA, Size=Medium|80|200|48|48
Type=GESTÃO E SEGURANÇA, Size=Small|440|200|40|40
Type=MANUFATURA, Size=Medium|320|20|48|48
Type=MANUFATURA, Size=Small|680|20|40|40
Type=MATERIAIS, Size=Medium|260|140|48|48
Type=MATERIAIS, Size=Small|620|140|40|40
Type=SISTEMAS DE ENERGIA, Size=Medium|200|80|48|48
Type=SISTEMAS DE ENERGIA, Size=Small|560|80|40|40
Type=PRODUÇÃO ALIMENTÍCIA, Size=Medium|320|140|48|48
Type=PRODUÇÃO ALIMENTÍCIA, Size=Small|680|140|40|40
Type=Icon, Size=Medium|20|20|48|48
Type=Icon-subtle, Size=Medium|80|260|48|48
Type=Icon, Size=Small|380|20|40|40
Type=Icon-subtle, Size=Small|432|260|40|40`;

const ALERT = `State=Info, Device=Desktop|21|280|436|242
State=Info, Device=Mobile|496|328|355|272
State=Success, Device=Desktop|21|540|436|242
State=Success, Device=Mobile|496|636|355|272
State=Danger, Device=Desktop|21|20|436|242
State=Danger, Device=Mobile|492|20|355|272
State=Warning, Device=Desktop|21|800|436|242
State=Warning, Device=Mobile|496|944|355|272`;

const ROW = `State=Default|20|20|538|50
State=Secondary|20|236|538|50
State=Default-Hover|20|74|538|50
State=Secondary-hover|20|290|538|50
State=Selected|20|128|538|50
State=Selected-hover|20|182|538|50`;

// Hover: caixa ampliada em 12px (a sombra 0 0 8 4 fica FORA do componente; spec.padding = 12 no adaptador)
const CARD = `Variant=Default|20|32|398|658
Variant=Hover|430|20|422|682`;

const CARD_SAMPLE = `Property 1=Default, Type=Desktop|32|20|204|166
Property 1=Default, Type=Mobile|274|26|204|126
Property 1=Hover, Type=Desktop|20|194|228|190
Property 1=Hover, Type=Mobile|250|194|228|150`;

const CAL_DAY = `Variants=Default|20|20|144|144
Variants=hover|184|20|144|144
Variants=Active|348|20|144|144
Variants=disable|512|20|144|144`;

const LIST = `Visual=Icon|20|20|375|174
Visual=Avatar|419|20|375|174`;

const g = (key: string, node: string, png: string, lines: string): VariantGroup => ({ key, node, png, lines });

export const VARIANTS_2: VariantGroup[] = [
  g('area-icon:light', '15508:957', 'docs/area-icon/figma/15508-957-light.png', AREA),
  g('area-icon:dark', '26989:3622', 'docs/area-icon/figma/26989-3622-dark.png', AREA),
  g('alert-box:light', '1349:4736', 'docs/alert-box/figma/1349-4736-light.png', ALERT),
  g('alert-box:dark', '26984:62', 'docs/alert-box/figma/26984-62-dark.png', ALERT),
  g('table-row:light', '23481:2117', 'docs/table/figma/23481-2117-light.png', ROW),
  g('card:light', '7731:291', 'docs/card/figma/7731-291-light.png', CARD),
  g('card:dark', '26989:3536', 'docs/card/figma/26989-3536-dark.png', CARD),
  g('card-sample:light', '22461:13726', 'docs/card-sample/figma/22461-13726-light.png', CARD_SAMPLE),
  g('card-sample:dark', '26989:3744', 'docs/card-sample/figma/26989-3744-dark.png', CARD_SAMPLE),
  g('calendar-day:light', '12694:2522', 'docs/calendar-day/figma/12694-2522-light.png', CAL_DAY),
  g('calendar-day:dark', '27460:1633', 'docs/calendar-day/figma/27460-1633-dark.png', CAL_DAY),
  g('footer:light', '22048:275', 'docs/footer/figma/22048-275-light.png', `Property 1=Default|20|20|1440|231
Property 1=Mob|553|271|375|448`),
  g('bottom-bar:light', '991:7131', 'docs/bottom-bar/figma/991-7131-light.png', 'Botton Bar|0|0|564|36'),
  // captura 212×262: o nó 200×250 tem 6px de sombra em volta
  g('highlight-term-tooltip:light', '24802:7828', 'docs/highlight-term-tooltip/figma/24802-7828-light.png', 'Highlight Term Tooltip|6|6|200|250'),
  g('list-section-item:light', '1537:4807', 'docs/list-section-item/figma/1537-4807-light.png', LIST),
  g('list-section-item:dark', '27589:7155', 'docs/list-section-item/figma/27589-7155-dark.png', LIST),
  g('modal:light', '21573:151', 'docs/modal/figma/21573-151-light.png', 'Modal|0|0|617|550'),
  g('modal:dark', '26928:689', 'docs/modal/figma/26928-689-dark.png', 'Modal|0|0|617|550'),
  g('breadcrumbs:light', '94:7170', 'docs/breadcrumbs/figma/94-7170-light.png', 'Breadcrumbs=Desktop|199|23|233|18'),
  g('breadcrumbs:dark', '25019:319', 'docs/breadcrumbs/figma/25019-319-dark.png', 'Breadcrumbs=Desktop|199|23|233|18'),
  g('circular-progress:light', '8806:208', 'docs/circular-progress/figma/8806-208-light.png', `Property 1=45|25|20|56|56
Property 1=66|20|96|66|66
Property 1=48|29|182|48|48`),
  g('card-variations:light', '7731:15516', 'docs/card/figma/7731-15516-light.png', `V1|30|0|398|602
V2|444|0|398|602
V3|30|618|398|538
V4|444|618|398|538
V5|30|1172|398|350
V6|444|1172|398|350
V7|30|1546|398|270
V8|444|1538|398|286
V9|81|1840|398|434
V10|495|1852|296|410`),
];
