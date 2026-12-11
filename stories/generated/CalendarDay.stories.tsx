// Gerado por scripts/generate-storybook.mjs.
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ComponentExample } from '../catalog';
const meta = { title: 'Componentes/CalendarDay', tags: ['autodocs'], argTypes: {"day":{"description":"","table":{"type":{"summary":"string | number"},"category":"Obrigatórias"}},"events":{"description":"","table":{"type":{"summary":"CalendarEvent[] | undefined"},"category":"Opcionais"}},"active":{"description":"Figma: Variants=Active.","table":{"type":{"summary":"boolean | undefined"},"category":"Opcionais"}},"disabled":{"description":"Figma: Variants=disable.","table":{"type":{"summary":"boolean | undefined"},"category":"Opcionais"}},"onSelect":{"description":"","table":{"type":{"summary":"(() => void) | undefined"},"category":"Opcionais"}}}, render: (args) => <ComponentExample name="CalendarDay" overrides={args} /> } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default_light: Story = { args: {}, globals: { theme: 'light' } };
export const Disabled_light: Story = { args: {"disabled":true}, globals: { theme: 'light' } };
export const Active_light: Story = { args: {"active":true}, globals: { theme: 'light' } };
export const Hover_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
export const Default_dark: Story = { args: {}, globals: { theme: 'dark' } };
export const Disabled_dark: Story = { args: {"disabled":true}, globals: { theme: 'dark' } };
export const Active_dark: Story = { args: {"active":true}, globals: { theme: 'dark' } };
export const Hover_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
