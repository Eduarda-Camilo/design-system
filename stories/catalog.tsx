import { createElement, useState, type ComponentType, type ReactNode } from 'react';
import * as DS from '../src';
import metadata from '../docs/componentes/manifest.json';
import sampleImage from '../components/Avatar/assets/avatar-sample.png';

const byName = new Map(metadata.map((component) => [component.name, component]));
const options = [
  { value: 'a', label: 'Opção A' },
  { value: 'b', label: 'Opção B' },
  { value: 'c', label: 'Opção C' },
];
const slices = [
  { label: 'Concluído', value: 60 },
  { label: 'Em andamento', value: 40 },
];
const items = [
  { id: 'a', label: 'Início', icon: 'home' },
  { id: 'b', label: 'Biblioteca', icon: 'menu_book' },
];
const series = [
  { name: 'Série A', values: [20, 60, 40] },
  { name: 'Série B', values: [40, 30, 55] },
];
const noop = () => {};

export function sampleProps(name: string): Record<string, unknown> {
  const component = byName.get(name);
  if (!component) throw new Error(`Componente desconhecido: ${name}`);
  const props: Record<string, unknown> = {};
  const defaults: Record<string, unknown> = {
    title: 'Example Title',
    label: 'Exemplo',
    children: 'Texto de exemplo',
    name: 'add',
    icon: 'add',
    'aria-label': 'Exemplo',
    options,
    items,
    tabs: [
      { id: 'a', label: 'Opção A' },
      { id: 'b', label: 'Opção B' },
    ],
    value: 45,
    day: 15,
    page: 1,
    pageCount: 10,
    onPageChange: noop,
    categories: ['Jan', 'Fev', 'Mar'],
    series,
    data: slices,
    segments: slices,
    axes: ['Ensino', 'Pesquisa', 'Extensão'],
    steps: items,
    current: 0,
    step: 1,
    total: 4,
    actions: [{ label: 'Minha conta', icon: 'person' }],
    profiles: items,
    src: sampleImage,
    address: 'Av. Exemplo, 100 — Brasília',
    content: 'Mais informações',
  };
  for (const prop of component.props) if (prop.required) props[prop.name] = defaults[prop.name] ?? 'Exemplo';
  if (
    ['Button', 'Tag', 'CardSample', 'Step', 'OutlineItem', 'ChatBubble', 'TooltipBubble', 'Theme'].includes(
      name,
    )
  )
    props.children = 'Texto de exemplo';
  if (
    [
      'Checkbox',
      'Radio',
      'Toggle',
      'Select',
      'Search',
      'TextInput',
      'PasswordInput',
      'TextArea',
      'DatePicker',
      'TimePicker',
      'UploadFile',
      'RichTextEditor',
    ].includes(name)
  )
    props.label = 'Exemplo';
  if (name === 'Toggle') {
    delete props.label;
    props['aria-label'] = 'Exemplo';
  }
  if (['Slider', 'NumberButton'].includes(name))
    Object.assign(props, { 'aria-label': 'Quantidade', defaultValue: 45 });
  if (name === 'Calendar') props.defaultMonth = new Date(2026, 11, 1);
  if (name === 'HeaderProfile')
    Object.assign(props, { profiles: items, value: 'a', userName: 'Pessoa exemplo' });
  if (name === 'ChatConversations') props.items = [{ id: 'a', text: 'Conversa de exemplo', date: 'Hoje' }];
  if (name === 'ChatInitiatives') props.items = ['Educação', 'Tecnologia'];
  if (name === 'TopCourses') props.items = [{ label: 'Curso de exemplo', value: 60 }];
  if (name === 'ChatImageBubble') Object.assign(props, { src: sampleImage, alt: 'Imagem de exemplo' });
  if (name === 'Cropper') props.src = sampleImage;
  if (name === 'Tooltip') props.children = <button type="button">Mais informações</button>;
  if (name === 'Card')
    Object.assign(props, {
      title: 'Curso de exemplo',
      description: 'Descrição curta do curso.',
      primaryAction: { label: 'Acessar' },
    });
  if (name === 'Avatar') props.initials = 'DN';
  if (name === 'AvatarGroup')
    props.children = [<DS.Avatar key="a" initials="DN" />, <DS.Avatar key="b" initials="BR" />];
  if (name === 'CheckboxGroup')
    props.children = [<DS.Checkbox key="a" label="Opção A" />, <DS.Checkbox key="b" label="Opção B" />];
  if (name === 'RadioGroup')
    props.children = [
      <DS.Radio key="a" name="demo" label="Opção A" />,
      <DS.Radio key="b" name="demo" label="Opção B" />,
    ];
  if (name === 'ScrollArea')
    Object.assign(props, {
      style: { height: 120, width: 240 },
      children: Array.from({ length: 12 }, (_, index) => <p key={index}>Linha {index + 1}</p>),
    });
  if (name === 'Table')
    props.children = (
      <DS.TableRow>
        <DS.TableCell>Conteúdo da tabela</DS.TableCell>
      </DS.TableRow>
    );
  if (name === 'TableRow') props.children = <DS.TableCell>Conteúdo da linha</DS.TableCell>;
  if (
    [
      'TableCell',
      'TableContainer',
      'Widget',
      'ChartCard',
      'ChatWidgetsPanel',
      'HighlightTermTooltip',
    ].includes(name)
  )
    props.children = 'Conteúdo de exemplo';
  if (name === 'Skeleton') Object.assign(props, { width: 240, height: 32 });
  return props;
}

export function ComponentExample({
  name,
  overrides = {},
}: {
  name: string;
  overrides?: Record<string, unknown>;
}) {
  const [state, setState] = useState<Record<string, unknown>>({});
  const props = { ...sampleProps(name), ...state, ...overrides };
  if (['Select', 'Segmented', 'Tabs', 'Slider', 'NumberButton', 'Calendar', 'ChatInput'].includes(name))
    props.onChange = (value: unknown) => setState((current) => ({ ...current, value }));
  if (name === 'Pagination')
    props.onPageChange = (page: number) => setState((current) => ({ ...current, page }));
  if (name === 'Stepper') props.onStepChange = (current: number) => setState({ current });
  if (name === 'HeaderProfile') props.onValueChange = (value: string) => setState({ value });
  const Component = DS[name as keyof typeof DS] as unknown as ComponentType<Record<string, unknown>>;
  if (name === 'Icon')
    return (
      <div style={{ display: 'flex' }}>{createElement(Component, { ...props, size: props.size ?? 24 })}</div>
    );
  return createElement(Component, props as { children?: ReactNode });
}
