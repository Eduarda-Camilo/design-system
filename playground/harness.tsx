/**
 * Harness usado pelos testes visuais (tests/figma-visual.spec.ts): monta UM componente React
 * por vez, sem estilos de demo. Estados Hover/Click são forçados pelo teste via CDP
 * (CSS.forcePseudoState), ou seja, exercitam as regras :hover/:active reais.
 */
import { createRoot, type Root } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { createElement, useState } from 'react';
import sampleAvatar from '../components/Avatar/assets/avatar-sample.png';
import { Icon, Button, ActionIcon, Tag, Checkbox, Radio, ScrollArea, Avatar, Toggle, Slider, HolographicGradients, ProgressBar, Badge, TooltipBubble, Logo, NumberButton, CircularProgress, Search, TextArea, Pagination, Calendar, CalendarDay, CalendarWeek, AreaIcon, Table, TableRow, TableCell, TableCellText, TableOptions, TableDropdown, TableContainer, AlertBox, Breadcrumbs, BottomBar, Card, CardSample, CardIcon, Collapse, EmptyState, FeedbackAlert, Filter, DatePicker, Cropper, Footer, ChartCard, BarChart, LineChart, AreaChart, PieChart, RadarChart, RadialBarChart, MetricCard, StackedProgress, TopCourses, Sidebar, SidebarButton, RichTextEditor, Widget, Support, TimePicker, UploadFile, TextInput, Select, Step, Stepper, Tabs, Segmented, Skeleton, SliderDots, Snackbar, OutlineItem, PasswordInput, SectionHeader, Header, HeaderButton, ThemeToggleButton, HeaderProfile, HeaderMenu, HeaderMobileMenu, GuidedTourActions, GuidedTourTooltip, GuidedTourModal, HighlightTermTooltip, ListSectionItem, Modal, ChatBubble, ChatMapBubble, ChatImageBubble, ChatActionButton, ChatMenuOption, ChatOptions, ChatSecondMenuButton, ChatLoad, ChatNaiButton, ChatInput, ChatEmojiBox, ChatAttachment, ChatConversations, ChatInitiatives, ChatWidgetsPanel } from '../src';

function StatefulPagination(props: any) {
  const [page, setPage] = useState<number>(props.page);
  return createElement(Pagination, { ...props, page, onPageChange: setPage });
}
function SampleRow(props: any) {
  return createElement(Table as any, { style: { width: 538 } }, createElement(TableRow as any, props,
    createElement(TableCell as any, null, createElement('div', { style: { height: 26 } })),
    createElement(TableCell as any, null, createElement('div', { style: { height: 26 } }))));
}
function SampleContainer(props: any) { return createElement(TableContainer as any, props, createElement(TableCellText as any, { title: 'Text Exemple', description: 'Description' })); }
const IMG = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="366" height="244"><rect width="366" height="244" fill="#999"/></svg>');
function SampleCard(props: any) {
  // texto exato do Figma (Course description), sem truncamento
  const long = "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.";
  if (Array.isArray(props.parts)) {
    // composição por partes (variações do Card padrão, Figma 7731:15516)
    const { parts, btnLabel, btnIcon, ...rest } = props;
    const has = (k: string) => parts.includes(k);
    const act = (label: string, icon?: string) => ({ label, icon });
    return createElement(Card as any, {
      header: has('header') ? createElement(AreaIcon as any, { area: 'icon' }) : undefined,
      headerEnd: has('header') ? createElement(Tag as any, { iconLeft: true, iconRight: true }, 'Text Content') : undefined,
      image: has('image') ? IMG : undefined, title: 'Example Title', subtitle: 'Example Subtitle', progress: has('progress') ? 75 : undefined,
      description: has('desc') ? long : undefined,
      infos: has('infos') ? [{ text: 'Example Description and Icon' }, { text: 'Example Description and Icon' }] : undefined,
      secondaryAction: has('btn1') || has('btn2') ? act(btnLabel ?? 'Text Button', btnIcon) : undefined,
      primaryAction: has('btn2') ? act('Text Button') : undefined, ...rest });
  }
  return createElement(Card as any, { header: createElement(AreaIcon as any, { area: 'icon' }), headerEnd: createElement(Tag as any, { iconLeft: true, iconRight: true }, 'Text Content'), image: IMG, title: 'Example Title', subtitle: 'Example Subtitle', progress: 75, description: long,
    infos: [{ text: 'Example Description and Icon' }, { text: 'Strong → DURAÇÃO' }], primaryAction: { label: 'Text Button' }, secondaryAction: { label: 'Text Button' }, ...props });
}
const registry: Record<string, any> = { Icon, ChatBubble, ChatMapBubble, ChatImageBubble, ChatActionButton, ChatMenuOption, ChatOptions, ChatSecondMenuButton, ChatLoad, ChatNaiButton, ChatInput, ChatEmojiBox, ChatAttachment, ChatConversations, ChatInitiatives, ChatWidgetsPanel, SampleCard, SampleRow, SampleContainer, StatefulPagination, Button, ActionIcon, Tag, Checkbox, Radio, ScrollArea, Avatar, Toggle, Slider, HolographicGradients, ProgressBar, Badge, TooltipBubble, Logo, NumberButton, CircularProgress, Search, TextArea, Pagination, Calendar, CalendarDay, CalendarWeek, AreaIcon, Table, TableRow, TableCell, TableCellText, TableOptions, TableDropdown, TableContainer, AlertBox, Breadcrumbs, BottomBar, Card, CardSample, CardIcon, Collapse, EmptyState, FeedbackAlert, Filter, DatePicker, Cropper, Footer, ChartCard, BarChart, LineChart, AreaChart, PieChart, RadarChart, RadialBarChart, MetricCard, StackedProgress, TopCourses, Sidebar, SidebarButton, RichTextEditor, Widget, Support, TimePicker, UploadFile, TextInput, Select, Step, Stepper, Tabs, Segmented, Skeleton, SliderDots, Snackbar, OutlineItem, PasswordInput, SectionHeader, Header, HeaderButton, ThemeToggleButton, HeaderProfile, HeaderMenu, HeaderMobileMenu, GuidedTourActions, GuidedTourTooltip, GuidedTourModal, HighlightTermTooltip, ListSectionItem, Modal };

export interface HarnessSpec {
  component: string;
  props?: Record<string, unknown>;
  children?: string;
  theme?: 'light' | 'dark';
  /** Fundo do palco (cor amostrada do canvas do Figma). */
  background?: string;
  /** Largura fixa da linha (Checkbox/Radio: o Figma usa linhas de largura fixa). */
  width?: number;
  /** Respiro em volta do componente (anéis/remover do Avatar). */
  padding?: number;
}

import { Tooltip } from '../src';
(window as any).__mountTooltip = () => {
  document.documentElement.setAttribute('data-theme', 'light');
  root ??= createRoot(document.getElementById('root')!);
  flushSync(() => root!.render(createElement('div', { id: 'stage', style: { padding: 60, display: 'inline-flex' } }, createElement(Tooltip as any, { content: 'Dica', placement: 'bottom-center' }, createElement('button', null, 'Alvo')))));
};

(window as any).__mountWeek = () => {
  document.documentElement.setAttribute('data-theme', 'light');
  root ??= createRoot(document.getElementById('root')!);
  const days = [1, 2, 3, 4, 5, 6, 7].map((n) => createElement(CalendarDay as any, { key: n, day: n }));
  flushSync(() => root!.render(createElement('div', { id: 'stage', style: { display: 'inline-flex' } }, createElement(CalendarWeek as any, null, ...days))));
};

let root: Root | null = null;
(window as any).__mount = (spec: HarnessSpec) => {
  document.documentElement.setAttribute('data-theme', spec.theme ?? 'light');
  document.body.style.background = spec.background ?? '#fff';
  const host = document.getElementById('root')!;
  root ??= createRoot(host);
  const Comp = registry[spec.component];
  const props: Record<string, unknown> = { ...spec.props };
  if (props.onRemove === true) props.onRemove = () => {};
  if (props.onSelect === 'noop') props.onSelect = () => {};
  for (const k of ['onBack', 'onFilter', 'onClose']) if (props[k] === 'noop') props[k] = () => {};
  if (props.src === 'sample') props.src = sampleAvatar;
  const toDate = (v: unknown) => { const [y, m, d] = String(v).split('-').map(Number); return new Date(y, m - 1, d); };
  for (const k of ['defaultMonth', 'value', 'defaultValue']) if (typeof props[k] === 'string' && !/^(Header|Segmented|Select|Tabs|TimePicker|MetricCard|Chat)/.test(String(spec.component))) props[k] = toDate(props[k]);
  if (props.value && typeof props.value === 'object' && ('start' in props.value || 'end' in props.value)) { const r = props.value as any; props.value = { start: r.start ? toDate(r.start) : null, end: r.end ? toDate(r.end) : null }; }
  if (props.src === 'crop-sample') props.src = IMG;
  // ReactNodes/ícones de exemplo para variantes do Figma (List Section Item): tag, avatar e ícone
  if (props.tag === 'sample') props.tag = createElement(Tag as any, { iconLeft: true, iconRight: true, variant: 'success' }, 'Text Content');
  if (props.avatar === 'sample') props.avatar = createElement(Avatar as any, { size: 'xs', src: sampleAvatar });
  if (props.visualIcon === 'add') props.visualIcon = 'add';
  if (props.profiles === 'sample') props.profiles = [{ id: 'padrao', label: 'Padrão', icon: 'face' }, { id: 'estudante', label: 'Estudante', icon: 'backpack' }, { id: 'docente', label: 'Docente', icon: 'menu_book' }, { id: 'sistema', label: 'Sistema', icon: 'code' }, { id: 'admin', label: 'Administrador', icon: 'badge' }, { id: 'empresa', label: 'Empresa', icon: 'work' }];
  if (props.actions === 'sample') props.actions = [{ label: 'Tema escuro', icon: 'dark_mode' }, { label: 'Notificações', icon: 'notifications_active' }, { label: 'Aplicativos', icon: 'apps' }, { label: 'Idioma', text: 'PT' }, { label: 'Sair', icon: 'exit_to_app' }];
  if (props.options === 'sample' && spec.component === 'Select') props.options = [{ value: 'a', label: 'Opção A' }, { value: 'b', label: 'Opção B' }, { value: 'c', label: 'Opção C', disabled: true }, { value: 'd', label: 'Opção D' }];
  if (props.files === 'sample') props.files = [{ id: '1', name: 'arquivo-1.pdf', size: 204800, progress: 60 }, { id: '2', name: 'foto.png', size: 1500000, progress: 100 }];
  if (props.items === 'sample' && spec.component === 'Sidebar') props.items = Array.from({ length: 7 }, (_, i) => ({ id: String(i), label: 'Item ' + (i + 1), ...(i === 0 ? { badge: 3 } : {}) }));
  if (props.apps === 'sample') props.apps = [{ id: 'a', label: 'Aprendizagem Industrial' }, { id: 'b', label: 'Carreira e empregabilidade' }, { id: 'c', label: 'Senai Play' }, { id: 'd', label: 'Futuro Digital' }, { id: 'e', label: 'Mundo Senai' }, { id: 'f', label: 'Simulador de entrevista' }];
  const cats = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago'];
  if (props.series === 'sample4') props.series = [0, 1, 2, 3].map((k) => ({ name: 'Série ' + (k + 1), values: cats.map((_, i) => 20 + ((i * 7 + k * 13) % 60)) }));
  if (props.series === 'sample2') props.series = [0, 1].map((k) => ({ name: 'Série ' + (k + 1), values: cats.map((_, i) => 20 + ((i * 11 + k * 17) % 70)) }));
  if (props.series === 'neg') props.series = [{ name: 'Saldo', values: [40, -20, 30, -50, 60, -10, 25, -35] }];
  if (props.categories === 'sample') props.categories = cats;
  if (props.data === 'slices') props.data = [{ label: 'A', value: 40 }, { label: 'B', value: 25 }, { label: 'C', value: 20 }, { label: 'D', value: 15 }];
  if (props.axes === 'sample') { props.axes = ['Curso', 'Curso', 'Curso', 'Curso', 'Curso', 'Curso']; props.series = [{ name: 'A', values: [80, 60, 90, 40, 70, 50] }]; }
  if (props.segments === 'sample') props.segments = [{ label: 'Concluídos', value: 50 }, { label: 'Em andamento', value: 30 }, { label: 'Não iniciados', value: 20 }];
  if (props.items === 'rank') props.items = [{ label: 'Curso A', description: 'Descrição', value: 120 }, { label: 'Curso B', description: 'Descrição', value: 90 }, { label: 'Curso C', description: 'Descrição', value: 60 }];
  if (props.tags === 'chips') props.tags = ['futuro.digital'];
  if (props.items === 'convs') props.items = Array.from({ length: 9 }, (_, i) => ({ id: String(i), text: 'Oi! Estou estudando sobre história', date: 'Quarta, 28/08/2024' }));
  if (props.items === 'initiatives') props.items = Array.from({ length: 7 }, (_, i) => 'Iniciativa ' + (i + 1));
  if (props.steps === 'sample') props.steps = [{ id: '1', label: 'Etapa 1' }, { id: '2', label: 'Etapa 2' }, { id: '3', label: 'Etapa 3' }];
  if (props.tabs === 'sample') props.tabs = [{ id: 'a', label: 'Example Text', count: 1 }, { id: 'b', label: 'Example Text' }, { id: 'c', label: 'Example Text' }];
  if (props.options === 'sample') props.options = [{ value: 'a', label: 'Text Button' }, { value: 'b', label: 'Text Button' }, { value: 'c', label: 'Text Button' }];
  if (props.tools === 'sample') props.tools = [{ label: 'Tema escuro', icon: 'dark_mode' }, { label: 'Notificações', icon: 'notifications_active' }];
  if (props.items === 'sample' && spec.component !== 'Sidebar') props.items = [{ id: 'a', label: 'Aprendizagem Industrial', icon: 'badge' }, { id: 'b', label: 'Senai Play', icon: 'apps', current: true }];
  if (props.icon === 'dark') props.icon = 'dark_mode';
  if (props.getMarkers === 'sample') props.getMarkers = (d: Date) => (d.getDate() === 10 ? ['secondary', 'primary', 'success'] : undefined);
  let node = createElement(Comp, props, spec.children);
  if (spec.width) node = createElement('div', { style: { display: 'grid', width: spec.width } }, node);
  const stage = createElement(
    'div',
    { id: 'stage', style: { display: 'inline-flex', padding: spec.padding ?? 0, background: spec.background ?? '#fff' } },
    node,
  );
  flushSync(() => root!.render(stage));
};
(window as any).__ready = true;
