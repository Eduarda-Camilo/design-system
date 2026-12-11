// Gerado por scripts/generate-storybook.mjs.
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ComponentExample } from '../catalog';
const meta = { title: 'Componentes/Modal', tags: ['autodocs'], argTypes: {"title":{"description":"","table":{"type":{"summary":"ReactNode"},"category":"Obrigatórias"}},"description":{"description":"","table":{"type":{"summary":"ReactNode"},"category":"Opcionais"}},"overlay":{"description":"Mostra o modal sobre um fundo escurecido (padrão false: só o painel, útil em docs/testes).","table":{"type":{"summary":"boolean | undefined"},"category":"Opcionais"}},"onClose":{"description":"","table":{"type":{"summary":"(() => void) | undefined"},"category":"Opcionais"}},"primaryAction":{"description":"","table":{"type":{"summary":"ModalAction | undefined"},"category":"Opcionais"}},"secondaryAction":{"description":"","table":{"type":{"summary":"ModalAction | undefined"},"category":"Opcionais"}},"children":{"description":"Conteúdo (Figma: slot \"Itens\").","table":{"type":{"summary":"ReactNode"},"category":"Opcionais"}}}, render: (args) => <ComponentExample name="Modal" overrides={args} /> } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default_light: Story = { args: {}, globals: { theme: 'light' } };
export const Overlay_light: Story = { args: {"overlay":true}, globals: { theme: 'light' } };
export const Hover_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
export const Default_dark: Story = { args: {}, globals: { theme: 'dark' } };
export const Overlay_dark: Story = { args: {"overlay":true}, globals: { theme: 'dark' } };
export const Hover_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
