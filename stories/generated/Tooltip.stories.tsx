// Gerado por scripts/generate-storybook.mjs.
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ComponentExample } from '../catalog';
const meta = { title: 'Componentes/Tooltip', tags: ['autodocs'], argTypes: {"content":{"description":"Texto (ou nó) do balão.","table":{"type":{"summary":"ReactNode"},"category":"Obrigatórias"}},"placement":{"description":"","table":{"type":{"summary":"TooltipPlacement | undefined"},"category":"Opcionais"}},"open":{"description":"Controle externo. Sem ele, abre com hover/foco e fecha com mouse-out/blur/Escape.","table":{"type":{"summary":"boolean | undefined"},"category":"Opcionais"}},"children":{"description":"Elemento alvo (um único elemento focável recebe `aria-describedby`).","table":{"type":{"summary":"ReactElement<Record<string, unknown>, string | import(\"react\").JSXElementConstructor<any>>"},"category":"Obrigatórias"}},"className":{"description":"","table":{"type":{"summary":"string | undefined"},"category":"Opcionais"}}}, render: (args) => <ComponentExample name="Tooltip" overrides={args} /> } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default_light: Story = { args: {}, globals: { theme: 'light' } };
export const Open_light: Story = { args: {"open":true}, globals: { theme: 'light' } };
export const Hover_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
export const Default_dark: Story = { args: {}, globals: { theme: 'dark' } };
export const Open_dark: Story = { args: {"open":true}, globals: { theme: 'dark' } };
export const Hover_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
