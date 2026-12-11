// Gerado por scripts/generate-storybook.mjs.
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ComponentExample } from '../catalog';
const meta = { title: 'Componentes/ChatNaiButton', tags: ['autodocs'], argTypes: {"loading":{"description":"Figma: Variant 11 — carregando (selo com os três pontos).","table":{"type":{"summary":"boolean | undefined"},"category":"Opcionais"}},"badge":{"description":"Figma: Variants 2–10 — selo com texto curto (ex.: \"Nova!\").","table":{"type":{"summary":"ReactNode"},"category":"Opcionais"}},"label":{"description":"","table":{"type":{"summary":"string | undefined"},"category":"Opcionais"}}}, render: (args) => <ComponentExample name="ChatNaiButton" overrides={args} /> } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default_light: Story = { args: {}, globals: { theme: 'light' } };
export const Loading_light: Story = { args: {"loading":true}, globals: { theme: 'light' } };
export const Hover_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
export const Default_dark: Story = { args: {}, globals: { theme: 'dark' } };
export const Loading_dark: Story = { args: {"loading":true}, globals: { theme: 'dark' } };
export const Hover_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
