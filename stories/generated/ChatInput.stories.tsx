// Gerado por scripts/generate-storybook.mjs.
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ComponentExample } from '../catalog';
const meta = { title: 'Componentes/ChatInput', tags: ['autodocs'], argTypes: {"mode":{"description":"","table":{"type":{"summary":"\"desktop\" | \"mobile\" | undefined"},"category":"Opcionais"}},"value":{"description":"","table":{"type":{"summary":"string | undefined"},"category":"Opcionais"}},"defaultValue":{"description":"","table":{"type":{"summary":"string | undefined"},"category":"Opcionais"}},"onChange":{"description":"","table":{"type":{"summary":"((v: string) => void) | undefined"},"category":"Opcionais"}},"onSend":{"description":"","table":{"type":{"summary":"((v: string) => void) | undefined"},"category":"Opcionais"}},"onRecord":{"description":"","table":{"type":{"summary":"(() => void) | undefined"},"category":"Opcionais"}},"onAddClick":{"description":"","table":{"type":{"summary":"(() => void) | undefined"},"category":"Opcionais"}},"above":{"description":"Slot acima do campo (painéis de emoji/anexo/conversas).","table":{"type":{"summary":"ReactNode"},"category":"Opcionais"}},"recordingTime":{"description":"Gravando áudio: mostra o tempo e \"Enviar áudio\".","table":{"type":{"summary":"string | undefined"},"category":"Opcionais"}}}, render: (args) => <ComponentExample name="ChatInput" overrides={args} /> } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default_light: Story = { args: {}, globals: { theme: 'light' } };
export const mode_desktop_light: Story = { args: {"mode":"desktop"}, globals: { theme: 'light' } };
export const mode_mobile_light: Story = { args: {"mode":"mobile"}, globals: { theme: 'light' } };
export const Hover_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
export const Default_dark: Story = { args: {}, globals: { theme: 'dark' } };
export const mode_desktop_dark: Story = { args: {"mode":"desktop"}, globals: { theme: 'dark' } };
export const mode_mobile_dark: Story = { args: {"mode":"mobile"}, globals: { theme: 'dark' } };
export const Hover_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
