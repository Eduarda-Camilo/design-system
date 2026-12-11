import type { StorybookConfig } from '@storybook/react-vite';
import { fileURLToPath } from 'node:url';

const config: StorybookConfig = {
  stories: ['../stories/generated/*.stories.tsx'],
  framework: {
    name: '@storybook/react-vite',
    options: { builder: { viteConfigPath: fileURLToPath(new URL('./vite.config.ts', import.meta.url)) } },
  },
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  // TS 7.0 não expõe a API de docgen esperada pelo Storybook 11.
  // ArgTypes são gerados pela toolchain independente de documentação.
  typescript: { reactDocgen: false },
  features: { docgenServer: false },
};
export default config;
