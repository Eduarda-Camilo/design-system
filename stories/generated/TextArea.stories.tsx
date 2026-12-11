// Gerado por scripts/generate-storybook.mjs.
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ComponentExample } from '../catalog';
const meta = { title: 'Componentes/TextArea', tags: ['autodocs'], argTypes: {"label":{"description":"","table":{"type":{"summary":"ReactNode"},"category":"Opcionais"}},"required":{"description":"","table":{"type":{"summary":"boolean | undefined"},"category":"Opcionais"}},"help":{"description":"","table":{"type":{"summary":"boolean | undefined"},"category":"Opcionais"}},"error":{"description":"","table":{"type":{"summary":"boolean | undefined"},"category":"Opcionais"}},"message":{"description":"Mensagem de erro (estado Error) — substitui o contador.","table":{"type":{"summary":"ReactNode"},"category":"Opcionais"}},"showCounter":{"description":"Mostra \"Você pode usar até N caracteres.\" abaixo (usa `maxLength`).","table":{"type":{"summary":"boolean | undefined"},"category":"Opcionais"}},"rowClassName":{"description":"","table":{"type":{"summary":"string | undefined"},"category":"Opcionais"}}}, render: (args) => <ComponentExample name="TextArea" overrides={args} /> } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default_light: Story = { args: {}, globals: { theme: 'light' } };
export const Disabled_light: Story = { args: {"disabled":true}, globals: { theme: 'light' } };
export const Error_light: Story = { args: {"error":true,"message":"Revise este campo."}, globals: { theme: 'light' } };
export const Hover_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
export const Default_dark: Story = { args: {}, globals: { theme: 'dark' } };
export const Disabled_dark: Story = { args: {"disabled":true}, globals: { theme: 'dark' } };
export const Error_dark: Story = { args: {"error":true,"message":"Revise este campo."}, globals: { theme: 'dark' } };
export const Hover_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
