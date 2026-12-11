import type { Preview } from '@storybook/react-vite';
import { Theme } from '../src/theme/ThemeProvider';
import '../src/index';

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Tema',
      toolbar: { icon: 'circlehollow', items: ['light', 'dark'], dynamicTitle: true },
    },
  },
  initialGlobals: { theme: 'light' },
  parameters: { layout: 'padded', a11y: { test: 'todo' } },
  decorators: [
    (Story, context) => (
      <Theme
        mode={context.globals.theme === 'dark' ? 'dark' : 'light'}
        style={{
          padding: 24,
          minHeight: 200,
          fontFamily: 'Open Sans, sans-serif',
          color: 'var(--Text-Neutral-Neutral-900)',
          background: 'var(--Background-Neutral-Neutral-50)',
        }}
      >
        <Story />
      </Theme>
    ),
  ],
};
export default preview;
