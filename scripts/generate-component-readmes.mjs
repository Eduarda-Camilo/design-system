import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { projectRoot } from './library-entries.mjs';
const components = JSON.parse(readFileSync(resolve(projectRoot, 'docs/componentes/manifest.json'), 'utf8'));
const defaults = {
  title: '"Exemplo"',
  label: '"Exemplo"',
  name: '"add"',
  icon: '"add"',
  'aria-label': '"Exemplo"',
  value: '{45}',
  day: '{15}',
  page: '{1}',
  pageCount: '{10}',
  current: '{0}',
  step: '{1}',
  total: '{4}',
  content: '"Detalhes"',
  address: '"Av. Exemplo, 100"',
  src: '"/imagem-do-seu-app.png"',
  options: '{[{ value: "a", label: "Opção A" }, { value: "b", label: "Opção B" }]}',
  tabs: '{[{ id: "a", label: "Opção A" }, { id: "b", label: "Opção B" }]}',
  items: '{[{ id: "a", label: "Início" }]}',
  profiles: '{[{ id: "a", label: "Perfil A" }]}',
  actions: '{[{ label: "Minha conta", icon: "person" }]}',
  steps: '{[{ id: "a", label: "Etapa A" }]}',
  categories: '{["Jan", "Fev", "Mar"]}',
  axes: '{["Ensino", "Pesquisa", "Extensão"]}',
  series: '{[{ name: "Série A", values: [20, 40, 60] }]}',
  data: '{[{ label: "Grupo A", value: 60 }, { label: "Grupo B", value: 40 }]}',
  segments: '{[{ label: "Concluído", value: 60 }, { label: "Restante", value: 40 }]}',
  onPageChange: '{(page) => console.log(page)}',
};
let compiled = `import { useState } from 'react';\nimport { ${components.map((component) => component.name).join(', ')} } from '../src';\n`;
for (const component of components) {
  let attrs = component.props
    .filter((prop) => prop.required && prop.name !== 'children')
    .map((prop) => {
      let expression = defaults[prop.name];
      if (component.name === 'HeaderProfile' && prop.name === 'value') expression = '"a"';
      if (component.name === 'ChatInitiatives' && prop.name === 'items')
        expression = '{["Educação", "Tecnologia"]}';
      if (component.name === 'ChatConversations' && prop.name === 'items')
        expression = '{[{ id: "a", text: "Conversa", date: "Hoje" }]}';
      if (component.name === 'TopCourses' && prop.name === 'items')
        expression = '{[{ label: "Curso A", value: 60 }]}';
      if (['BottomBar', 'Breadcrumbs'].includes(component.name) && prop.name === 'items')
        expression = '{[{ label: "Início" }]}';
      if (['TableOptions', 'TableDropdown'].includes(component.name) && prop.name === 'options')
        expression = '{[{ label: "Editar" }, { label: "Excluir" }]}';
      if (!expression) throw new Error(`Exemplo obrigatório não mapeado: ${component.name}.${prop.name}`);
      return `${prop.name}=${expression}`;
    })
    .join(' ');
  let children = component.props.some((prop) => prop.name === 'children' && prop.required) ? 'Conteúdo' : '';
  let prelude = '';
  if (component.name === 'Tooltip') children = '<button type="button">Ajuda</button>';
  if (['Button', 'Tag', 'CardSample', 'Theme'].includes(component.name)) children = 'Conteúdo';
  if (
    ['DatePicker', 'TimePicker', 'TextInput', 'TextArea', 'Select', 'Checkbox', 'Radio'].includes(
      component.name,
    )
  )
    attrs += ' label="Exemplo"';
  if (component.name === 'Toggle') attrs += ' aria-label="Exemplo"';
  if (component.name === 'Avatar') attrs += ' initials="DN"';
  if (component.name === 'Card') attrs += ' title="Curso de exemplo" description="Descrição curta do curso."';
  if (['Modal', 'Collapse'].includes(component.name)) children = 'Conteúdo de exemplo';
  if (component.name === 'Slider') attrs += ' aria-label="Quantidade" defaultValue={50}';
  if (component.name === 'Pagination') {
    prelude = 'const [page, setPage] = useState(1);';
    attrs = 'page={page} pageCount={10} onPageChange={setPage}';
  }
  if (component.name === 'Calendar') {
    prelude = 'const [date, setDate] = useState<Date | null>(null);';
    attrs = 'mode="single" value={date} onChange={setDate}';
  }
  let jsx = children
    ? `<${component.name}${attrs ? ' ' + attrs : ''}>${children}</${component.name}>`
    : `<${component.name}${attrs ? ' ' + attrs : ''} />`;
  if (component.name === 'Icon')
    jsx = `<div style={{ display: 'flex' }}><Icon name="settings" size={24} /></div>`;
  const code = `${prelude ? "import { useState } from 'react';\n" : ''}import { ${component.name} } from '@eduarda.camilo/design-system';\nimport '@eduarda.camilo/design-system/styles.css';\n\nexport function Example() {\n  ${prelude}\n  return (${jsx});\n}`;
  const folder = resolve(projectRoot, 'docs/componentes', component.name);
  mkdirSync(folder, { recursive: true });
  const props = component.props
    .filter(
      (prop) =>
        prop.required ||
        ['size', 'variant', 'disabled', 'value', 'defaultValue', 'onChange', 'open', 'onClose'].includes(
          prop.name,
        ),
    )
    .slice(0, 8);
  writeFileSync(
    resolve(folder, 'README.md'),
    `# ${component.name}\n\n${component.description}\n\n| Prop | Obrigatória | Tipo |\n| --- | --- | --- |\n${props.map((prop) => `| \`${prop.name}\` | ${prop.required ? 'Sim' : 'Não'} | \`${prop.type.replaceAll('|', '\\|')}\` |`).join('\n') || '| — | — | Atributos nativos e opções no tipo original. |'}\n\n\`\`\`tsx\n${code}\n\`\`\`\n\n[Todas as props](../${component.name}.md) · [Variantes e estados no Storybook](../../../stories/generated/${component.name}.stories.tsx).\n${component.name === 'Icon' ? '\nO exemplo usa um slot flex. O dimensionamento inline isolado permanece como limitação de layout registrada em docs/pendencias.md.\n' : ''}`,
  );
  compiled += `function Example${component.name}() { ${prelude} return (${jsx}); }\nvoid Example${component.name};\n`;
}
mkdirSync(resolve(projectRoot, 'artifacts'), { recursive: true });
writeFileSync(resolve(projectRoot, 'artifacts/readme-examples.tsx'), compiled);
writeFileSync(
  resolve(projectRoot, 'docs/componentes/index.md'),
  `# Componentes\n\n${components.length} READMEs curtos com props e exemplos; as tabelas completas continuam nos arquivos .md ao lado.\n\n${components.map((component) => `- [${component.name}](${component.name}/README.md)`).join('\n')}\n`,
);
console.log(`${components.length} READMEs e exemplos TypeScript gerados.`);
