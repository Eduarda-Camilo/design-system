import ts from 'typescript-docgen';
import { createRequire } from 'node:module';
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname, extname } from 'node:path';
import { libraryEntries, projectRoot } from './library-entries.mjs';
const require = createRequire(import.meta.url);
const tokens = resolve(projectRoot, 'src/styles/tokens.css');
const symbols = require.resolve('@material-symbols/font-300/rounded.css');
const output = resolve(projectRoot, 'lib/styles');
mkdirSync(output, { recursive: true });

function resolveImport(specifier, importer) {
  const base = resolve(dirname(importer), specifier);
  return [base, `${base}.ts`, `${base}.tsx`, resolve(base, 'index.ts')].find(
    (file) => existsSync(file) && /\.(css|tsx?)$/.test(file),
  );
}
function cssText(file, seen = new Set()) {
  if (seen.has(file)) return '';
  seen.add(file);
  return readFileSync(file, 'utf8')
    .replace(/@import\s+["']([^"']+)["']\s*;/g, (_, specifier) =>
      cssText(
        specifier.startsWith('.') ? resolve(dirname(file), specifier) : require.resolve(specifier),
        seen,
      ),
    )
    .replace(/url\(\s*["']?([^\s"')]+)["']?\s*\)/g, (match, source) => {
      if (/^(data:|https?:|#)/.test(source)) return match;
      const asset = resolve(dirname(file), source);
      const format = extname(asset).slice(1);
      const mime = {
        woff: 'font/woff',
        woff2: 'font/woff2',
        ttf: 'font/ttf',
        png: 'image/png',
        svg: 'image/svg+xml',
      }[format];
      if (!mime) throw new Error(`Formato de asset não tratado: ${asset}`);
      return `url("data:${mime};base64,${readFileSync(asset).toString('base64')}")`;
    });
}
writeFileSync(resolve(projectRoot, 'lib/base.css'), cssText(tokens) + '\n' + cssText(symbols));
for (const [name, entry] of Object.entries(libraryEntries)) {
  if (name === 'index') continue;
  const visited = new Set();
  const styles = new Set();
  function visit(file) {
    if (visited.has(file)) return;
    visited.add(file);
    if (file.endsWith('.css')) {
      if (file !== tokens && file !== symbols) styles.add(file);
      return;
    }
    const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
    for (const node of source.statements) {
      if (
        !(ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) ||
        !node.moduleSpecifier ||
        !ts.isStringLiteral(node.moduleSpecifier)
      )
        continue;
      if (ts.isImportDeclaration(node) && node.importClause?.isTypeOnly) continue;
      const specifier = node.moduleSpecifier.text;
      const target = specifier.startsWith('.')
        ? resolveImport(specifier, file)
        : specifier.endsWith('.css')
          ? require.resolve(specifier)
          : undefined;
      if (target) visit(target);
    }
  }
  visit(resolve(projectRoot, entry));
  writeFileSync(resolve(output, `${name}.css`), [...styles].map((file) => cssText(file)).join('\n'));
}
console.log('CSS por entrada gerado com dependências transitivas e base compartilhada.');
