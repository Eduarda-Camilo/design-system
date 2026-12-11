// Gerado por scripts/generate-storybook.mjs.
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ComponentExample } from '../catalog';
const meta = { title: 'Componentes/Checkbox', tags: ['autodocs'], argTypes: {"label":{"description":"Texto do rótulo. Sem rótulo = \"No text\" do Figma: passe `aria-label`.","table":{"type":{"summary":"ReactNode"},"category":"Opcionais"}},"boxSide":{"description":"Figma: Box Side. Padrão `left`.","table":{"type":{"summary":"\"left\" | \"right\" | undefined"},"category":"Opcionais"}},"checkIcon":{"description":"Ícone de marcado (Material Symbols ou componente <svg>). Padrão: 'check' (\"check\" do Figma).","table":{"type":{"summary":"IconSlot | undefined"},"category":"Opcionais"}},"rowClassName":{"description":"Classe da linha (<label>).","table":{"type":{"summary":"string | undefined"},"category":"Opcionais"}}}, render: (args) => <ComponentExample name="Checkbox" overrides={args} /> } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default_light: Story = { args: {}, globals: { theme: 'light' } };
export const Disabled_light: Story = { args: {"disabled":true}, globals: { theme: 'light' } };
export const Checked_light: Story = { args: {"defaultChecked":true}, globals: { theme: 'light' } };
export const Hover_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
export const Default_dark: Story = { args: {}, globals: { theme: 'dark' } };
export const Disabled_dark: Story = { args: {"disabled":true}, globals: { theme: 'dark' } };
export const Checked_dark: Story = { args: {"defaultChecked":true}, globals: { theme: 'dark' } };
export const Hover_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
