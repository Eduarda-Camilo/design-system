// Gerado por scripts/generate-storybook.mjs.
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ComponentExample } from '../catalog';
const meta = { title: 'Componentes/PieChart', tags: ['autodocs'], argTypes: {"data":{"description":"","table":{"type":{"summary":"Slice[]"},"category":"Obrigatórias"}},"variant":{"description":"","table":{"type":{"summary":"\"pie\" | \"donut\" | \"half\" | undefined"},"category":"Opcionais"}},"title":{"description":"","table":{"type":{"summary":"ReactNode"},"category":"Obrigatórias"}},"subtitle":{"description":"","table":{"type":{"summary":"ReactNode"},"category":"Opcionais"}}}, render: (args) => <ComponentExample name="PieChart" overrides={args} /> } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default_light: Story = { args: {}, globals: { theme: 'light' } };
export const variant_pie_light: Story = { args: {"variant":"pie"}, globals: { theme: 'light' } };
export const variant_donut_light: Story = { args: {"variant":"donut"}, globals: { theme: 'light' } };
export const variant_half_light: Story = { args: {"variant":"half"}, globals: { theme: 'light' } };
export const Hover_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
export const Default_dark: Story = { args: {}, globals: { theme: 'dark' } };
export const variant_pie_dark: Story = { args: {"variant":"pie"}, globals: { theme: 'dark' } };
export const variant_donut_dark: Story = { args: {"variant":"donut"}, globals: { theme: 'dark' } };
export const variant_half_dark: Story = { args: {"variant":"half"}, globals: { theme: 'dark' } };
export const Hover_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
