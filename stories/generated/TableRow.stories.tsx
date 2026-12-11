// Gerado por scripts/generate-storybook.mjs.
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ComponentExample } from '../catalog';
const meta = { title: 'Componentes/TableRow', tags: ['autodocs'], argTypes: {"variant":{"description":"Figma: State = Default | Secondary (zebra).","table":{"type":{"summary":"\"default\" | \"secondary\" | undefined"},"category":"Opcionais"}},"selected":{"description":"Figma: State = Selected.","table":{"type":{"summary":"boolean | undefined"},"category":"Opcionais"}},"onSelect":{"description":"Linha clicável: ganha foco por teclado e `onClick`.","table":{"type":{"summary":"(() => void) | undefined"},"category":"Opcionais"}}}, render: (args) => <ComponentExample name="TableRow" overrides={args} /> } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default_light: Story = { args: {}, globals: { theme: 'light' } };
export const variant_default_light: Story = { args: {"variant":"default"}, globals: { theme: 'light' } };
export const variant_secondary_light: Story = { args: {"variant":"secondary"}, globals: { theme: 'light' } };
export const Selected_light: Story = { args: {"selected":true}, globals: { theme: 'light' } };
export const Hover_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
export const Default_dark: Story = { args: {}, globals: { theme: 'dark' } };
export const variant_default_dark: Story = { args: {"variant":"default"}, globals: { theme: 'dark' } };
export const variant_secondary_dark: Story = { args: {"variant":"secondary"}, globals: { theme: 'dark' } };
export const Selected_dark: Story = { args: {"selected":true}, globals: { theme: 'dark' } };
export const Hover_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
