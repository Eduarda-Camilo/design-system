// Gerado por scripts/generate-storybook.mjs.
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ComponentExample } from '../catalog';
const meta = { title: 'Componentes/HeaderMobileMenu', tags: ['autodocs'], argTypes: {"items":{"description":"","table":{"type":{"summary":"HeaderMobileMenuItem[]"},"category":"Obrigatórias"}},"tools":{"description":"","table":{"type":{"summary":"HeaderMenuAction[] | undefined"},"category":"Opcionais"}},"collapsible":{"description":"DECISÃO PROVISÓRIA (o Figma não mostra o botão de abrir/fechar): com `collapsible` aparece um botão de ícone (menu/close) que mostra e esconde o painel.","table":{"type":{"summary":"boolean | undefined"},"category":"Opcionais"}},"open":{"description":"","table":{"type":{"summary":"boolean | undefined"},"category":"Opcionais"}},"defaultOpen":{"description":"","table":{"type":{"summary":"boolean | undefined"},"category":"Opcionais"}},"onOpenChange":{"description":"","table":{"type":{"summary":"((open: boolean) => void) | undefined"},"category":"Opcionais"}}}, render: (args) => <ComponentExample name="HeaderMobileMenu" overrides={args} /> } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default_light: Story = { args: {}, globals: { theme: 'light' } };
export const Open_light: Story = { args: {"open":true}, globals: { theme: 'light' } };
export const DefaultOpen_light: Story = { args: {"defaultOpen":true}, globals: { theme: 'light' } };
export const Hover_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
export const Default_dark: Story = { args: {}, globals: { theme: 'dark' } };
export const Open_dark: Story = { args: {"open":true}, globals: { theme: 'dark' } };
export const DefaultOpen_dark: Story = { args: {"defaultOpen":true}, globals: { theme: 'dark' } };
export const Hover_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
