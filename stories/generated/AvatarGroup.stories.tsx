// Gerado por scripts/generate-storybook.mjs.
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ComponentExample } from '../catalog';
const meta = { title: 'Componentes/AvatarGroup', tags: ['autodocs'], argTypes: {"extra":{"description":"Avatares excedentes (\"+N\").","table":{"type":{"summary":"number | undefined"},"category":"Opcionais"}},"size":{"description":"","table":{"type":{"summary":"\"md\" | \"sm\" | \"xs\" | undefined"},"category":"Opcionais"}}}, render: (args) => <ComponentExample name="AvatarGroup" overrides={args} /> } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default_light: Story = { args: {}, globals: { theme: 'light' } };
export const size_md_light: Story = { args: {"size":"md"}, globals: { theme: 'light' } };
export const size_sm_light: Story = { args: {"size":"sm"}, globals: { theme: 'light' } };
export const size_xs_light: Story = { args: {"size":"xs"}, globals: { theme: 'light' } };
export const Hover_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
export const Default_dark: Story = { args: {}, globals: { theme: 'dark' } };
export const size_md_dark: Story = { args: {"size":"md"}, globals: { theme: 'dark' } };
export const size_sm_dark: Story = { args: {"size":"sm"}, globals: { theme: 'dark' } };
export const size_xs_dark: Story = { args: {"size":"xs"}, globals: { theme: 'dark' } };
export const Hover_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
