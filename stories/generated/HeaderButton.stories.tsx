// Gerado por scripts/generate-storybook.mjs.
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ComponentExample } from '../catalog';
const meta = { title: 'Componentes/HeaderButton', tags: ['autodocs'], argTypes: {"icon":{"description":"Ícone MUI (18px).","table":{"type":{"summary":"IconSlot | undefined"},"category":"Opcionais"}},"text":{"description":"Texto curto no lugar do ícone (ex.: \"PT\"). Figma: Default-text.","table":{"type":{"summary":"string | undefined"},"category":"Opcionais"}},"label":{"description":"Rótulo acessível e do tooltip (aparece no hover/foco).","table":{"type":{"summary":"string"},"category":"Obrigatórias"}},"kind":{"description":"Figma: Tipo = Header (40) | Menu (34) | header-mob (40). `mobile-menu` = 48 (Menu Mobile).","table":{"type":{"summary":"\"header\" | \"menu\" | \"mobile-menu\" | undefined"},"category":"Opcionais"}},"selected":{"description":"Figma: Click.","table":{"type":{"summary":"boolean | undefined"},"category":"Opcionais"}},"tooltip":{"description":"Mostra o tooltip. Padrão true.","table":{"type":{"summary":"boolean | undefined"},"category":"Opcionais"}}}, render: (args) => <ComponentExample name="HeaderButton" overrides={args} /> } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default_light: Story = { args: {}, globals: { theme: 'light' } };
export const Selected_light: Story = { args: {"selected":true}, globals: { theme: 'light' } };
export const Hover_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
export const Default_dark: Story = { args: {}, globals: { theme: 'dark' } };
export const Selected_dark: Story = { args: {"selected":true}, globals: { theme: 'dark' } };
export const Hover_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
