import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { projectRoot } from './library-entries.mjs';
const components = JSON.parse(readFileSync(resolve(projectRoot, 'docs/componentes/manifest.json'), 'utf8'));
const folder = resolve(projectRoot, 'stories/generated');
mkdirSync(folder, { recursive: true });
const nativeDisabled = new Set([
  'Button',
  'ActionIcon',
  'IconButton',
  'Checkbox',
  'Radio',
  'Toggle',
  'Search',
  'TextArea',
  'TextInput',
  'PasswordInput',
  'DatePicker',
  'TimePicker',
  'Select',
  'Slider',
  'NumberButton',
]);
let count = 0;
for (const component of components) {
  const cases = [{ name: 'Default', props: {} }];
  for (const prop of component.props.filter((prop) =>
    ['variant', 'size', 'state', 'device', 'tone', 'placement', 'mode', 'defaultView'].includes(prop.name),
  )) {
    const values = [...prop.type.matchAll(/"([^"\n]+)"/g)].map((match) => match[1]);
    for (const value of values)
      cases.push({
        name: `${prop.name}_${value}`.replace(/[^a-zA-Z0-9]/g, '_'),
        props: { [prop.name]: value },
      });
  }
  if (nativeDisabled.has(component.name) || component.props.some((prop) => prop.name === 'disabled'))
    cases.push({ name: 'Disabled', props: { disabled: true } });
  if (component.props.some((prop) => prop.name === 'error'))
    cases.push({ name: 'Error', props: { error: true, message: 'Revise este campo.' } });
  for (const flag of ['checked', 'selected', 'open', 'defaultOpen', 'loading', 'active', 'overlay'])
    if (component.props.some((prop) => prop.name === flag))
      cases.push({ name: flag[0].toUpperCase() + flag.slice(1), props: { [flag]: true } });
  if (['Checkbox', 'Radio', 'Toggle'].includes(component.name))
    cases.push({ name: 'Checked', props: { defaultChecked: true } });
  const argTypes = Object.fromEntries(
    component.props.map((prop) => [
      prop.name,
      {
        description: prop.description,
        table: { type: { summary: prop.type }, category: prop.required ? 'Obrigatórias' : 'Opcionais' },
      },
    ]),
  );
  let source = `// Gerado por scripts/generate-storybook.mjs.\nimport type { Meta, StoryObj } from '@storybook/react-vite';\nimport { ComponentExample } from '../catalog';\nconst meta = { title: 'Componentes/${component.name}', tags: ['autodocs'], argTypes: ${JSON.stringify(argTypes)}, render: (args) => <ComponentExample name=${JSON.stringify(component.name)} overrides={args} /> } satisfies Meta;\nexport default meta;\ntype Story = StoryObj<typeof meta>;\n`;
  for (const theme of ['light', 'dark']) {
    for (const variant of cases) {
      const args = { ...variant.props, ...(component.name === 'Theme' ? { mode: theme } : {}) };
      source += `export const ${variant.name}_${theme}: Story = { args: ${JSON.stringify(args)}, globals: { theme: '${theme}' } };\n`;
      count++;
    }
    for (const state of ['Hover', 'Focus']) {
      source += `export const ${state}_${theme}: Story = { globals: { theme: '${theme}' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) ${state === 'Focus' ? 'target.focus()' : "{ const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }"}; } };\n`;
      count++;
    }
  }
  writeFileSync(resolve(folder, `${component.name}.stories.tsx`), source);
}
console.log(`${count} stories geradas para ${components.length} componentes em temas claro e escuro.`);
