// Gerado por scripts/generate-storybook.mjs.
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ComponentExample } from '../catalog';
const meta = { title: 'Componentes/ActionIcon', tags: ['autodocs'], argTypes: {"aria-label":{"description":"Nome acessível (obrigatório: o botão não tem texto).","table":{"type":{"summary":"string"},"category":"Obrigatórias"}},"variant":{"description":"Figma: Variant (Filled, Outline, Subtle, Light, IA).","table":{"type":{"summary":"ButtonVariant | undefined"},"category":"Opcionais"}},"size":{"description":"LG 56, MD 48, SM 40, XS 32.","table":{"type":{"summary":"ButtonSize | undefined"},"category":"Opcionais"}},"icon":{"description":"Ícone: nome do Material Symbols (snake_case do Figma, ex.: `'settings'`) ou um componente <svg> próprio. Padrão: `'add'`.","table":{"type":{"summary":"IconSlot | undefined"},"category":"Opcionais"}}}, render: (args) => <ComponentExample name="ActionIcon" overrides={args} /> } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default_light: Story = { args: {}, globals: { theme: 'light' } };
export const Disabled_light: Story = { args: {"disabled":true}, globals: { theme: 'light' } };
export const Hover_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
export const Default_dark: Story = { args: {}, globals: { theme: 'dark' } };
export const Disabled_dark: Story = { args: {"disabled":true}, globals: { theme: 'dark' } };
export const Hover_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
