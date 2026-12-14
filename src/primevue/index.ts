import { createDsPreset } from './preset';
import iconMap from './icon-map.json';

export { createDsPreset, dsPresetDefinition } from './preset';
export { dsGlobalCss, dsIconCss, dsToastCss } from './css';
export type { DsPresetOptions, DsVariant, DsMode } from './preset';

/** Preset PrimeVue 4 com o tema padrão do DS (primária laranja). */
export const DsPreset = createDsPreset();
/** Preset PrimeVue 4 com a variante Habilita (primária azul, secundária laranja). */
export const DsHabilitaPreset = createDsPreset({ variant: 'habilita' });

export default DsPreset;

/** PrimeIcons (classe `pi-*`) -> nome do Material Symbols (ligadura), para prop `icon` e slots. */
export const primeIconToMaterialSymbol: Readonly<Record<string, string>> = iconMap;
