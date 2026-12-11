// Gerado por scripts/generate-storybook.mjs.
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ComponentExample } from '../catalog';
const meta = { title: 'Componentes/ChatOptions', tags: ['autodocs'], argTypes: {"mode":{"description":"","table":{"type":{"summary":"\"desktop\" | \"mobile\" | undefined"},"category":"Opcionais"}},"active":{"description":"","table":{"type":{"summary":"\"emoji\" | \"anexo\" | \"conversas\" | null | undefined"},"category":"Opcionais"}},"onSelect":{"description":"","table":{"type":{"summary":"((o: Exclude<ChatOption, \"default\">) => void) | undefined"},"category":"Opcionais"}}}, render: (args) => <ComponentExample name="ChatOptions" overrides={args} /> } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default_light: Story = { args: {}, globals: { theme: 'light' } };
export const mode_desktop_light: Story = { args: {"mode":"desktop"}, globals: { theme: 'light' } };
export const mode_mobile_light: Story = { args: {"mode":"mobile"}, globals: { theme: 'light' } };
export const Active_light: Story = { args: {"active":true}, globals: { theme: 'light' } };
export const Hover_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
export const Default_dark: Story = { args: {}, globals: { theme: 'dark' } };
export const mode_desktop_dark: Story = { args: {"mode":"desktop"}, globals: { theme: 'dark' } };
export const mode_mobile_dark: Story = { args: {"mode":"mobile"}, globals: { theme: 'dark' } };
export const Active_dark: Story = { args: {"active":true}, globals: { theme: 'dark' } };
export const Hover_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
