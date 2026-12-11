// Gerado por scripts/generate-storybook.mjs.
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ComponentExample } from '../catalog';
const meta = { title: 'Componentes/CardIcon', tags: ['autodocs'], argTypes: {"tone":{"description":"Figma: Property 1 (Gradient 1, Gradient 2, Primary).","table":{"type":{"summary":"\"primary\" | \"gradient-1\" | \"gradient-2\" | undefined"},"category":"Opcionais"}},"icon":{"description":"","table":{"type":{"summary":"IconSlot | undefined"},"category":"Opcionais"}}}, render: (args) => <ComponentExample name="CardIcon" overrides={args} /> } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default_light: Story = { args: {}, globals: { theme: 'light' } };
export const tone_primary_light: Story = { args: {"tone":"primary"}, globals: { theme: 'light' } };
export const tone_gradient_1_light: Story = { args: {"tone":"gradient-1"}, globals: { theme: 'light' } };
export const tone_gradient_2_light: Story = { args: {"tone":"gradient-2"}, globals: { theme: 'light' } };
export const Hover_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
export const Default_dark: Story = { args: {}, globals: { theme: 'dark' } };
export const tone_primary_dark: Story = { args: {"tone":"primary"}, globals: { theme: 'dark' } };
export const tone_gradient_1_dark: Story = { args: {"tone":"gradient-1"}, globals: { theme: 'dark' } };
export const tone_gradient_2_dark: Story = { args: {"tone":"gradient-2"}, globals: { theme: 'dark' } };
export const Hover_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
