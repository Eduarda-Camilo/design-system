import { createApp } from 'vue';
import PrimeVue from 'primevue/config';
import ToastService from 'primevue/toastservice';
import '@fontsource/open-sans/400.css';
import '@fontsource/open-sans/600.css';
import '@fontsource/open-sans/700.css';
import '@material-symbols/font-300/rounded.css';
import '@eduarda.camilo/design-system/primevue/icons.css';
import '@eduarda.camilo/design-system/primevue/holographic.css';
import { DsPreset, DsHabilitaPreset } from '@eduarda.camilo/design-system/primevue';
import Parity from './Parity.vue';

// Página usada pelo teste de paridade (tests/parity): ?dark=1 e ?habilita=1
const params = new URLSearchParams(location.search);
if (params.get('dark')) document.documentElement.dataset.theme = 'dark';
createApp(Parity)
  .use(PrimeVue, {
    theme: {
      preset: params.get('habilita') ? DsHabilitaPreset : DsPreset,
      options: { darkModeSelector: '[data-theme="dark"]', cssLayer: false },
    },
  })
  .use(ToastService)
  .mount('#app');
