// Gerado por scripts/generate-storybook.mjs.
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ComponentExample } from '../catalog';
const meta = { title: 'Componentes/Support', tags: ['autodocs'], argTypes: {"title":{"description":"","table":{"type":{"summary":"ReactNode"},"category":"Opcionais"}},"description":{"description":"","table":{"type":{"summary":"ReactNode"},"category":"Opcionais"}},"onClose":{"description":"","table":{"type":{"summary":"(() => void) | undefined"},"category":"Opcionais"}},"onSubmit":{"description":"","table":{"type":{"summary":"((values: SupportValues) => void) | undefined"},"category":"Opcionais"}},"submitLabel":{"description":"","table":{"type":{"summary":"string | undefined"},"category":"Opcionais"}},"maxLength":{"description":"","table":{"type":{"summary":"number | undefined"},"category":"Opcionais"}}}, render: (args) => <ComponentExample name="Support" overrides={args} /> } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default_light: Story = { args: {}, globals: { theme: 'light' } };
export const Hover_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
export const Default_dark: Story = { args: {}, globals: { theme: 'dark' } };
export const Hover_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
