import ts from 'typescript-docgen';
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, relative } from 'node:path';
import { libraryEntries, projectRoot } from './library-entries.mjs';

const configPath = resolve(projectRoot, 'tsconfig.json');
const config = ts.readConfigFile(configPath, ts.sys.readFile);
const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, projectRoot);
const program = ts.createProgram([resolve(projectRoot, 'src/index.ts')], { ...parsed.options, noEmit: true });
const checker = program.getTypeChecker();
const source = program.getSourceFile(resolve(projectRoot, 'src/index.ts'));
const moduleSymbol = checker.getSymbolAtLocation(source);
const components = [];
const clean = (value) => String(value).replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
const displayType = (type, node) =>
  checker
    .typeToString(type, node, ts.TypeFormatFlags.NoTruncation)
    .replace(/import\("[^"]*node_modules\/@types\/react\/index"\)/g, 'import("react")');
const keyboard = {
  Button: 'Enter/Espaço ativam o botão nativo; disabled bloqueia a ativação.',
  Modal:
    'Com overlay: Tab/Shift+Tab ficam no diálogo; Escape fecha e devolve foco ao acionador. O consumidor controla a montagem pelo onClose.',
  Select:
    'Combobox/listbox nomeados pelo rótulo; setas, Home/End e busca ignoram opções desabilitadas. Enter/Espaço escolhem; Escape fecha.',
  Tabs: 'Tablist/tab; setas e Home/End movem foco/seleção e ignoram abas desabilitadas. O consumidor implementa os painéis associados.',
  Segmented: 'Radiogroup/radio; setas movem foco e seleção.',
  Slider:
    'Slider com aria-valuemin/max/now; setas, PageUp/PageDown e Home/End. Informe aria-label ou aria-labelledby.',
  Calendar:
    'Setas movem o foco entre dias/semanas, Home/End vão às bordas da semana e o foco cruza meses; Enter/Espaço selecionam.',
  DatePicker:
    'Combobox/dialog vinculados; Alt+seta para baixo abre e foca o calendário, Escape ou seleção devolvem foco. Digitação manual preservada.',
  TimePicker:
    'Combobox/dialog e listas nomeadas. Setas/Home/End movem foco; Enter/Espaço escolhem; Escape devolve foco ao acionador.',
  Collapse:
    'Botão com aria-expanded e aria-controls; região aberta recebe nome pelo cabeçalho. Enter/Espaço alternam sem perder foco.',
  Snackbar:
    'Status/alert com anúncio atômico; não captura foco. O consumidor controla montagem, duração e eventual retorno do foco após remover o aviso.',
  Pagination: 'Nav nomeada, página atual por aria-current; botões nativos e formulário de destino.',
  RichTextEditor:
    'Área contentEditable e toolbar com botões nomeados; menus e foco precisam de revisão manual.',
};

for (const exported of checker.getExportsOfModule(moduleSymbol)) {
  if (!/^[A-Z]/.test(exported.name)) continue;
  const symbol = exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported;
  const declaration = symbol.valueDeclaration ?? symbol.declarations?.[0];
  if (!declaration || !(symbol.flags & ts.SymbolFlags.Value)) continue;
  const type = checker.getTypeOfSymbolAtLocation(symbol, declaration);
  const signature = type.getCallSignatures()[0];
  if (!signature) continue;
  const parameter = signature.parameters[0];
  const propsType = parameter && checker.getTypeOfSymbolAtLocation(parameter, declaration);
  const props = propsType
    ? checker.getPropertiesOfType(propsType).flatMap((prop) => {
        const node = prop.valueDeclaration ?? prop.declarations?.[0];
        if (!node || node.getSourceFile().fileName.includes('node_modules')) return [];
        const propType = checker.getTypeOfSymbolAtLocation(prop, node);
        return [
          {
            name: prop.name,
            required: !(prop.flags & ts.SymbolFlags.Optional),
            type: displayType(propType, node),
            description: ts.displayPartsToString(prop.getDocumentationComment(checker)),
          },
        ];
      })
    : [];
  // Inclui propriedades de cada membro de uma união discriminada, como CalendarProps.
  if (propsType?.isUnion())
    for (const member of propsType.types)
      for (const prop of checker.getPropertiesOfType(member)) {
        if (props.some((known) => known.name === prop.name)) continue;
        const node = prop.valueDeclaration ?? prop.declarations?.[0];
        if (!node || node.getSourceFile().fileName.includes('node_modules')) continue;
        props.push({
          name: prop.name,
          required: false,
          type: displayType(checker.getTypeOfSymbolAtLocation(prop, node), node),
          description: 'Disponível em uma variante da união de props.',
        });
      }
  const file = relative(projectRoot, declaration.getSourceFile().fileName).replaceAll('\\', '/');
  const folder = file.match(/^src\/components\/([^/]+)/)?.[1];
  const entry =
    Object.entries(libraryEntries).find(([, value]) =>
      folder ? value === `src/components/${folder}/index.ts` : value === file,
    )?.[0] ?? 'index';
  components.push({
    name: exported.name,
    entry,
    source: file,
    description: ts.displayPartsToString(symbol.getDocumentationComment(checker)),
    props,
    accessibility:
      keyboard[exported.name] ??
      'Use os nomes acessíveis e atributos nativos expostos pela API. Estados de mouse/foco são CSS nativo. Consulte a auditoria de acessibilidade antes do uso em produção.',
  });
}
components.sort((a, b) => a.name.localeCompare(b.name));
const out = resolve(projectRoot, 'docs/componentes');
mkdirSync(out, { recursive: true });
for (const component of components) {
  const rows = component.props
    .map(
      (prop) =>
        `| \`${clean(prop.name)}\` | ${prop.required ? 'Sim' : 'Não'} | \`${clean(prop.type)}\` | ${clean(prop.description)} |`,
    )
    .join('\n');
  writeFileSync(
    resolve(out, `${component.name}.md`),
    `# ${component.name}\n\n${component.description}\n\nFonte: [${component.source}](../../${component.source}). Gerado a partir dos tipos; não edite esta tabela manualmente.\n\n## Uso\n\n\`\`\`tsx\nimport '@eduarda.camilo/design-system/styles.css';\nimport { ${component.name} } from '@eduarda.camilo/design-system${component.entry === 'index' ? '' : `/${component.entry}`}';\n\`\`\`\n\nExemplos executáveis e variantes em [Storybook](../../stories/generated/${component.name}.stories.tsx), com temas claro/escuro. Propriedades obrigatórias devem ser preenchidas como nos exemplos.\n\n## Props próprias e herdadas do DS\n\nAtributos DOM/React herdados continuam disponíveis conforme a interface TypeScript original; não são repetidos na tabela.\n\n| Prop | Obrigatória | Tipo / variantes | Descrição |\n| --- | --- | --- | --- |\n${rows || '| — | — | Sem props próprias | Consulte o tipo de origem. |'}\n\n## Estados e acessibilidade\n\n${component.accessibility}\n`,
  );
}
writeFileSync(
  resolve(out, 'index.md'),
  `# Componentes\n\n${components.length} exports React documentados a partir dos tipos existentes.\n\n${components.map((component) => `- [${component.name}](${component.name}.md)`).join('\n')}\n`,
);
writeFileSync(resolve(out, 'manifest.json'), `${JSON.stringify(components, null, 2)}\n`);

const cssRoot = resolve(projectRoot, 'dist/css');
const collect = (file) =>
  Object.fromEntries(
    [...readFileSync(resolve(cssRoot, file), 'utf8').matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((match) => [
      match[1],
      match[2].trim(),
    ]),
  );
const light = collect('tokens-light.css');
const dark = collect('tokens-dark.css');
const base = Object.assign(
  {},
  ...readdirSync(cssRoot)
    .filter(
      (file) =>
        file.endsWith('.css') &&
        !file.startsWith('primevue-') &&
        !['tokens-light.css', 'tokens-dark.css', 'tokens.css'].includes(file),
    )
    .map(collect),
);
const tokens = [...new Set([...Object.keys(base), ...Object.keys(light), ...Object.keys(dark)])].sort();
writeFileSync(
  resolve(projectRoot, 'docs/TOKENS-GERADOS.md'),
  `# Tokens gerados\n\nExtraídos de dist/css; valores preservados. Para consumir: \`var(--nome-do-token)\`. Nomes sem valor escuro específico herdam o valor base/claro.\n\n| Token | Claro / base | Escuro | Uso sugerido pelo nome |\n| --- | --- | --- | --- |\n${tokens.map((name) => `| \`${name}\` | \`${clean(light[name] ?? base[name] ?? '—')}\` | \`${clean(dark[name] ?? base[name] ?? light[name] ?? '—')}\` | ${clean(name.replace(/^--/, '').split('-').slice(0, 2).join(' / '))} |`).join('\n')}\n`,
);

const tracked = ['size', 'variant', 'disabled', 'onChange', 'value', 'defaultValue', 'aria-label'];
const apiRows = components
  .filter((component) => component.props.some((prop) => tracked.includes(prop.name)))
  .map(
    (component) =>
      `| ${component.name} | ${tracked
        .map((name) => {
          const prop = component.props.find((candidate) => candidate.name === name);
          return prop ? `\`${clean(prop.type)}\`` : '—';
        })
        .join(' | ')} |`,
  );
writeFileSync(
  resolve(projectRoot, 'docs/API-CONSISTENCIA.md'),
  `# Consistência de API\n\nAuditoria somente de leitura. “—” indica que a prop não foi declarada na camada própria do DS; atributos nativos podem ser herdados. Nenhum nome ou assinatura foi alterado.\n\n## Divergências e aliases compatíveis propostos\n\n- Button usa \`variant\`; AlertBox usa \`state\`; FeedbackAlert usa \`type\`. Propor aliases opcionais só após definir um vocabulário comum, preservando todos os valores atuais.\n- Tabs usa opções com \`id\`; Select/Segmented usam \`value\`. Propor conversores de dados, sem renomear a API atual.\n- Pagination usa \`page/onPageChange\` e é controlado; NumberButton/Slider usam \`value/defaultValue/onChange\`. Propor aliases \`value/onChange\` na Pagination, sem remover a forma atual.\n- Checkbox/Radio/Toggle usam \`checked/defaultChecked\` e eventos nativos; Select/Segmented retornam strings; Slider retorna número; Calendar retorna Date ou intervalo. Não unificar esses callbacks sem um adaptador tipado.\n- Modal usa montagem condicional e \`onClose\`; Tooltip e menus expõem \`open\`. Documentar essa diferença; um futuro alias \`open\` precisa preservar o uso por montagem.\n- Calendar não tem \`defaultValue\` para seleção simples e aceita valor Date ou intervalo conforme \`mode\`. Documentar controle da seleção.\n- Nem todos os componentes têm disabled ou permitem aria-label diretamente (Select expõe label, sem aria-label próprio). Propor encaminhamento compatível em etapa autorizada.\n\n## Inventário de assinaturas\n\n| Componente | ${tracked.join(' | ')} |\n| --- | ${tracked.map(() => '---').join(' | ')} |\n${apiRows.join('\n')}\n`,
);
console.log(`${components.length} componentes, ${tokens.length} tokens e inventário de API documentados.`);
