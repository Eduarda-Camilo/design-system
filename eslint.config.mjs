import { createRequire } from 'node:module';
const requireQuality = createRequire(new URL('./tools/quality/package.json', import.meta.url));
const js = requireQuality('@eslint/js');
const tseslint = requireQuality('typescript-eslint');
const globals = requireQuality('globals');
const legacyRules = Object.assign(
  {},
  js.configs.recommended.rules,
  ...tseslint.configs.recommended.map((config) => config.rules ?? {}),
);
const warnings = Object.fromEntries(
  Object.entries(legacyRules)
    .filter(([, value]) => value !== 'off' && value !== 0)
    .map(([name, value]) => [name, Array.isArray(value) ? ['warn', ...value.slice(1)] : 'warn']),
);
export default [
  {
    ignores: [
      '**/node_modules/**',
      '**/dist/**',
      'lib/**',
      'artifacts/**',
      '.npm-cache/**',
      'docs/**',
      'variables/**',
      'stories/generated/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      '@typescript-eslint/no-require-imports': 'off',
    },
  },
  // O briefing protege os fontes e testes recebidos. Os achados são avisos
  // explícitos nesta etapa; não são corrigidos automaticamente nem ocultados.
  {
    files: [
      'src/**',
      'playground/main.tsx',
      'playground/harness.tsx',
      'tests/*.spec.ts',
      'tests/support/**',
      'scripts/gen-symbols.mjs',
      'scripts/limpeza.mjs',
      'scripts/sync-check.mjs',
      'scripts/verify-button-tokens.js',
      'build-tokens.js',
    ],
    ignores: ['tests/a11y-*.spec.ts'],
    rules: warnings,
  },
  // Harness e testes manipulam o DOM e payloads do Figma sem tipos: `any` é aceito aqui.
  {
    files: ['playground/harness.tsx', 'tests/**/*.ts'],
    rules: { '@typescript-eslint/no-explicit-any': 'off' },
  },
  {
    files: ['src/utils/focus.ts'],
    rules: { ...legacyRules, '@typescript-eslint/no-require-imports': 'off' },
  },
];
