// Gerado por scripts/generate-storybook.mjs.
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ComponentExample } from '../catalog';
const meta = { title: 'Componentes/Theme', tags: ['autodocs'], argTypes: {"mode":{"description":"Tema dos tokens: Light (padrão) ou Dark.","table":{"type":{"summary":"\"light\" | \"dark\" | undefined"},"category":"Opcionais"}}}, render: (args) => <ComponentExample name="Theme" overrides={args} /> } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default_light: Story = { args: {"mode":"light"}, globals: { theme: 'light' } };
export const mode_light_light: Story = { args: {"mode":"light"}, globals: { theme: 'light' } };
export const mode_dark_light: Story = { args: {"mode":"light"}, globals: { theme: 'light' } };
export const Hover_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
export const Default_dark: Story = { args: {"mode":"dark"}, globals: { theme: 'dark' } };
export const mode_light_dark: Story = { args: {"mode":"dark"}, globals: { theme: 'dark' } };
export const mode_dark_dark: Story = { args: {"mode":"dark"}, globals: { theme: 'dark' } };
export const Hover_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
