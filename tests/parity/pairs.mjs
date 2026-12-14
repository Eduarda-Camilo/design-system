// Pares DS React × PrimeVue medidos pelo teste de paridade.
// `react` e `vue` são seletores dentro de cada página; `props` são propriedades de estilo computado comparadas.
const box = [
  'height',
  'paddingTop',
  'paddingRight',
  'paddingBottom',
  'paddingLeft',
  'borderTopLeftRadius',
  'backgroundColor',
  'boxShadow',
];
// Campos: a altura é fixa e o texto fica centrado, então o padding vertical não aparece; no Select o recuo fica no rótulo.
const field = ['height', 'borderTopLeftRadius', 'backgroundColor', 'boxShadow'];
const text = ['fontFamily', 'fontSize', 'fontWeight', 'lineHeight', 'letterSpacing', 'color'];
const border = ['borderTopWidth', 'borderTopStyle', 'borderTopColor'];
// Propriedade com nome/forma diferente nos dois lados que desenha a mesma coisa (ex.: sombra interna do DS × borda do PrimeVue).
const shadowColor = (vueProp) => ({ vueProp, reactProp: 'boxShadow', normalize: 'firstColor' });

export const pairs = [
  ...['lg', 'md', 'sm'].map((size) => ({
    name: `Button filled ${size}`,
    react: `[data-p=btn-filled-${size}]`,
    vue: `[data-p=btn-filled-${size}]`,
    props: [...box, ...text, 'columnGap'],
  })),
  {
    name: 'Button outline md',
    react: '[data-p=btn-outline-md]',
    vue: '[data-p=btn-outline-md]',
    props: [...box, ...text],
  },
  {
    name: 'Button subtle md',
    react: '[data-p=btn-subtle-md]',
    vue: '[data-p=btn-subtle-md]',
    props: [...box, ...text],
  },
  {
    name: 'Button disabled md',
    react: '[data-p=btn-disabled-md]',
    vue: '[data-p=btn-disabled-md]',
    props: ['height', 'backgroundColor', 'color'],
  },
  ...['lg', 'md', 'sm'].flatMap((size) => [
    {
      name: `InputText ${size}`,
      react: `[data-p=input-${size}] .field__box`,
      vue: `[data-p=input-${size}]`,
      props: [...field, 'paddingLeft', 'paddingRight', ...border],
    },
    {
      name: `InputText ${size} texto`,
      react: `[data-p=input-${size}] .field__control`,
      vue: `[data-p=input-${size}]`,
      props: text,
    },
    {
      name: `Select ${size}`,
      react: `[data-p=select-${size}] .select__box`,
      vue: `[data-p=select-${size}]`,
      props: [...field, ...border],
    },
    {
      name: `Select ${size} texto`,
      react: `[data-p=select-${size}] .select__value`,
      vue: `[data-p=select-${size}] .p-select-label`,
      props: text,
    },
  ]),
  {
    name: 'InputText inválido',
    react: '[data-p=input-error] .field__box',
    vue: '[data-p=input-error]',
    props: ['borderTopColor'],
  },
  {
    name: 'Checkbox',
    react: '[data-p=checkbox-wrap] .checkbox__box',
    vue: '[data-p=checkbox] .p-checkbox-box',
    props: ['width', 'height', 'borderTopLeftRadius', 'backgroundColor', ...border],
  },
  {
    name: 'Checkbox desmarcado',
    react: '[data-p=checkbox-off-wrap] .checkbox__box',
    vue: '[data-p=checkbox-off] .p-checkbox-box',
    props: ['width', 'height', 'borderTopLeftRadius', 'backgroundColor', ...border],
  },
  {
    name: 'Toggle',
    react: '[data-p=toggle-wrap] .toggle__track',
    vue: '[data-p=toggle] .p-toggleswitch-slider',
    props: ['width', 'height', 'borderTopLeftRadius', 'backgroundColor'],
  },
  {
    name: 'Tag success',
    react: '[data-p=tag-success]',
    vue: '[data-p=tag-success]',
    props: [...box.filter((p) => p !== 'boxShadow'), ...text],
  },
  {
    name: 'Tag neutral',
    react: '[data-p=tag-neutral]',
    vue: '[data-p=tag-neutral]',
    props: [...box.filter((p) => p !== 'boxShadow'), ...text],
  },
  {
    name: 'Breadcrumb item',
    react: '[data-p=breadcrumb] .breadcrumbs__text',
    vue: '[data-p=breadcrumb] .p-breadcrumb-item-link',
    props: [...text],
  },
  {
    name: 'Tab ativa',
    react: '[data-p=tabs] .tab[aria-selected=true]',
    vue: '[data-p=tabs] .p-tab-active',
    props: ['height', 'paddingLeft', 'paddingRight', ...text],
  },
  {
    name: 'Tab ativa: indicador',
    react: '[data-p=tabs] .tab[aria-selected=true]',
    vue: '[data-p=tabs] .p-tablist-active-bar',
    props: [shadowColor('backgroundColor')],
  },
  {
    name: 'Snackbar × Toast info',
    react: '[data-p=snackbar-info] .snackbar',
    vue: '.p-toast-message-info',
    props: ['width', 'borderTopLeftRadius', 'backgroundColor', 'boxShadow'],
  },
  {
    name: 'Snackbar × Toast título',
    react: '[data-p=snackbar-info] .snackbar__title',
    vue: '.p-toast-message-info .p-toast-summary',
    props: text,
  },
  {
    name: 'Snackbar × Toast descrição',
    react: '[data-p=snackbar-info] .snackbar__description',
    vue: '.p-toast-message-info .p-toast-detail',
    props: text,
  },
  {
    name: 'Modal × Dialog',
    react: '[data-p=modal-wrap] .modal',
    vue: '.p-dialog',
    props: ['width', 'borderTopLeftRadius', 'backgroundColor', 'boxShadow'],
  },
  {
    name: 'Modal × Dialog título',
    react: '[data-p=modal-wrap] .modal__title',
    vue: '.p-dialog-title',
    props: text,
  },
  {
    name: 'Table linha',
    react: '[data-p=table-wrap] .table-row',
    vue: '[data-p=table] tbody tr',
    props: ['height', 'backgroundColor'],
  },
  {
    name: 'Table linha: divisória',
    react: '[data-p=table-wrap] .table-row',
    vue: '[data-p=table] tbody td',
    props: [shadowColor('borderBottomColor')],
  },
  {
    name: 'Table célula texto',
    react: '[data-p=table-wrap] .table-cell__title',
    vue: '[data-p=table] tbody td',
    props: text,
  },

  {
    name: 'Button filled xs',
    react: '[data-p=btn-filled-xs]',
    vue: '[data-p=btn-filled-xs]',
    props: [...box, ...text, 'columnGap'],
  },
  {
    name: 'Select seta',
    react: '[data-p=select-md] .select__arrow',
    vue: '[data-p=select-md] .p-select-dropdown',
    vuePseudo: '::after',
    props: [{ reactProp: 'width', vueProp: 'fontSize' }, 'color'],
  },
  {
    name: 'Breadcrumb separador',
    react: '[data-p=breadcrumb] .breadcrumbs__sep',
    vue: '[data-p=breadcrumb] .p-breadcrumb-separator',
    vuePseudo: '::after',
    props: [{ reactProp: 'width', vueProp: 'fontSize' }, 'color'],
  },
  {
    name: 'Breadcrumb item atual',
    react: '[data-p=breadcrumb] .breadcrumbs__text[aria-current=page]',
    vue: '[data-p=breadcrumb] .p-breadcrumb-item:last-child .p-breadcrumb-item-link',
    props: ['fontWeight', 'color'],
  },
  {
    name: 'Dialog fechar',
    react: '[data-p=modal-wrap] .modal__close',
    vue: '.p-dialog-close-button',
    props: ['width', 'height', 'color'],
  },
  ...['info', 'danger'].flatMap((state) => {
    const toast = state === 'danger' ? 'error' : state;
    return [
      {
        name: `Toast ${toast}: selo`,
        react: `[data-p=snackbar-${state}] .snackbar__badge`,
        vue: `.p-toast-message-${toast} .p-toast-message-content`,
        vuePseudo: '::before',
        props: ['width', 'height', 'borderTopLeftRadius', 'backgroundColor', 'color'],
      },
      {
        name: `Toast ${toast}: degradê`,
        react: `[data-p=snackbar-${state}] .snackbar`,
        reactPseudo: '::before',
        vue: `.p-toast-message-${toast}`,
        vuePseudo: '::before',
        props: ['width', 'height', 'left', 'top', 'opacity', 'borderTopLeftRadius', 'backgroundImage'],
      },
    ];
  }),
  {
    name: 'Holographic: fundo',
    react: '[data-p=holo] .holo',
    vue: '[data-p=holo] .holo',
    props: ['backgroundColor'],
  },
  {
    name: 'Holographic: mancha secundária',
    react: '[data-p=holo] .holo__blob--1',
    vue: '[data-p=holo] .holo__blob--1',
    props: ['backgroundColor', 'filter', 'width', 'height'],
  },
  {
    name: 'Holographic: mancha primária',
    react: '[data-p=holo] .holo__blob--4',
    vue: '[data-p=holo] .holo__blob--4',
    props: ['backgroundColor'],
  },
  {
    name: 'Holographic soft: mancha secundária',
    react: '[data-p=holo-soft] .holo__blob--1',
    vue: '[data-p=holo-soft] .holo__blob--1',
    props: ['backgroundColor'],
  },
  {
    name: 'Holographic soft: mancha primária',
    react: '[data-p=holo-soft] .holo__blob--4',
    vue: '[data-p=holo-soft] .holo__blob--4',
    props: ['backgroundColor'],
  },
];
