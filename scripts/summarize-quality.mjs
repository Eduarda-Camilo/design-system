import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, relative } from 'node:path';
import { stripVTControlCharacters } from 'node:util';
import { projectRoot } from './library-entries.mjs';
const read = (file) => JSON.parse(readFileSync(resolve(projectRoot, 'artifacts', file), 'utf8'));
const a11y = read('a11y-results.json');
const specs = (suite) => [...(suite.specs ?? []), ...(suite.suites ?? []).flatMap(specs)];
const failed = a11y.suites.flatMap(specs).flatMap((spec) =>
  spec.tests
    .filter((test) => test.status === 'unexpected')
    .map((test) => ({
      title: spec.title,
      file: spec.file,
      line: spec.line,
      message: stripVTControlCharacters(test.results.at(-1)?.error?.message ?? '')
        .split('\n')
        .slice(0, 12)
        .join('\n'),
    })),
);
const lint = read('lint.json');
const summary = {
  date: '2026-12-10',
  accessibility: {
    passed: a11y.stats.expected,
    failed: a11y.stats.unexpected,
    skipped: a11y.stats.skipped,
    failures: failed,
  },
  lint: {
    errors: lint.reduce((count, file) => count + file.errorCount, 0),
    warnings: lint.reduce((count, file) => count + file.warningCount, 0),
    files: lint
      .filter((file) => file.messages.length)
      .map((file) => ({
        file: relative(projectRoot, file.filePath).replaceAll('\\', '/'),
        messages: file.messages.map(({ ruleId, severity, message, line }) => ({
          ruleId,
          severity,
          message,
          line,
        })),
      })),
  },
  strict: read('strict-audit.json'),
  storybook: read('storybook-results.json'),
  externalConsumer: read('external-consumer-result.json'),
  consumer: read('consumer-result.json'),
  consumerPartial: read('consumer-partial-result.json'),
  size: {
    checked: read('package-size.json').length,
    exceeded: read('package-size.json').filter((entry) => entry.gzip > entry.limit).length,
  },
  cleanup: {
    comparison: read('cleanup-comparison.json'),
    removed: read('cleanup-removed.json'),
    before: read('cleanup-before-a11y.json').stats,
    after: read('cleanup-after-a11y.json').stats,
    pixels: read('invariants/after-cleanup/comparison.json'),
  },
  accessibilityPixels: read('invariants/after-accessibility/comparison.json'),
};
mkdirSync(resolve(projectRoot, 'docs/qualidade'), { recursive: true });
writeFileSync(resolve(projectRoot, 'docs/qualidade/resultado.json'), JSON.stringify(summary, null, 2) + '\n');
console.log(
  `Resumo salvo: ${summary.accessibility.passed} testes passaram, ${summary.accessibility.failed} pendências; ${summary.lint.errors} erros e ${summary.lint.warnings} avisos de lint.`,
);
