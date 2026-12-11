// Gerado por scripts/generate-storybook.mjs.
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ComponentExample } from '../catalog';
const meta = { title: 'Componentes/Breadcrumbs', tags: ['autodocs'], argTypes: {"items":{"description":"","table":{"type":{"summary":"BreadcrumbItem[]"},"category":"Obrigatórias"}},"size":{"description":"md = 12/18 (Figma 94:7170); sm = 10/14 (Figma 25022:464).","table":{"type":{"summary":"\"md\" | \"sm\" | undefined"},"category":"Opcionais"}},"maxItems":{"description":"Acima deste número de itens, o miolo vira \"…\" (Figma mostra: início, início, …, atual).","table":{"type":{"summary":"number | undefined"},"category":"Opcionais"}}}, render: (args) => <ComponentExample name="Breadcrumbs" overrides={args} /> } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default_light: Story = { args: {}, globals: { theme: 'light' } };
export const size_md_light: Story = { args: {"size":"md"}, globals: { theme: 'light' } };
export const size_sm_light: Story = { args: {"size":"sm"}, globals: { theme: 'light' } };
export const Hover_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
export const Default_dark: Story = { args: {}, globals: { theme: 'dark' } };
export const size_md_dark: Story = { args: {"size":"md"}, globals: { theme: 'dark' } };
export const size_sm_dark: Story = { args: {"size":"sm"}, globals: { theme: 'dark' } };
export const Hover_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
