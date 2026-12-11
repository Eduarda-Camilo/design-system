// Gerado por scripts/generate-storybook.mjs.
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ComponentExample } from '../catalog';
const meta = { title: 'Componentes/AlertBox', tags: ['autodocs'], argTypes: {"state":{"description":"Figma: State.","table":{"type":{"summary":"AlertBoxState | undefined"},"category":"Opcionais"}},"device":{"description":"Figma: Device.","table":{"type":{"summary":"\"desktop\" | \"mobile\" | undefined"},"category":"Opcionais"}},"title":{"description":"","table":{"type":{"summary":"ReactNode"},"category":"Obrigatórias"}},"description":{"description":"","table":{"type":{"summary":"ReactNode"},"category":"Opcionais"}},"secondaryAction":{"description":"Ação secundária (Subtle) e principal (Filled).","table":{"type":{"summary":"AlertBoxAction | undefined"},"category":"Opcionais"}},"primaryAction":{"description":"","table":{"type":{"summary":"AlertBoxAction | undefined"},"category":"Opcionais"}},"icon":{"description":"Substitui o ícone do estado.","table":{"type":{"summary":"IconSlot | undefined"},"category":"Opcionais"}}}, render: (args) => <ComponentExample name="AlertBox" overrides={args} /> } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default_light: Story = { args: {}, globals: { theme: 'light' } };
export const device_desktop_light: Story = { args: {"device":"desktop"}, globals: { theme: 'light' } };
export const device_mobile_light: Story = { args: {"device":"mobile"}, globals: { theme: 'light' } };
export const Hover_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_light: Story = { globals: { theme: 'light' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
export const Default_dark: Story = { args: {}, globals: { theme: 'dark' } };
export const device_desktop_dark: Story = { args: {"device":"desktop"}, globals: { theme: 'dark' } };
export const device_mobile_dark: Story = { args: {"device":"mobile"}, globals: { theme: 'dark' } };
export const Hover_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) { const { userEvent } = await import('storybook/test'); await userEvent.hover(target); }; } };
export const Focus_dark: Story = { globals: { theme: 'dark' }, play: async ({ canvasElement }) => { const target = canvasElement.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled), [tabindex="0"]'); if (target) target.focus(); } };
