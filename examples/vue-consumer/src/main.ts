import { createApp } from 'vue';
import PrimeVue from 'primevue/config';
import ToastService from 'primevue/toastservice';
import ConfirmationService from 'primevue/confirmationservice';

// Fontes: Open Sans (texto) e Material Symbols Rounded (ícones)
import '@fontsource/open-sans/400.css';
import '@fontsource/open-sans/600.css';
import '@fontsource/open-sans/700.css';
import '@material-symbols/font-300/rounded.css';

// Tokens do DS como variáveis CSS (opcional: o preset já embute os valores) + classes de ícone
import '@eduarda.camilo/design-system/tokens';
import '@eduarda.camilo/design-system/primevue/icons.css';

import { DsPreset } from '@eduarda.camilo/design-system/primevue';
import App from './App.vue';

createApp(App)
  .use(PrimeVue, {
    theme: {
      preset: DsPreset,
      options: { darkModeSelector: '[data-theme="dark"]', cssLayer: false },
    },
  })
  .use(ToastService)
  .use(ConfirmationService)
  .mount('#app');
