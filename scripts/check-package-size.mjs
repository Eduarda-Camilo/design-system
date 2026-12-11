import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { gzipSync } from 'node:zlib';
import ts from 'typescript-docgen';
import { libraryEntries, projectRoot } from './library-entries.mjs';
const limits = JSON.parse(readFileSync(resolve(projectRoot, 'package-size.config.json'), 'utf8'));
const results = [];
function graphBytes(file, seen = new Set()) {
  if (seen.has(file)) return '';
  seen.add(file);
  const code = readFileSync(file, 'utf8');
  const source = ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
  let result = code;
  for (const node of source.statements) {
    if (
      !(ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) ||
      !node.moduleSpecifier ||
      !ts.isStringLiteral(node.moduleSpecifier)
    )
      continue;
    const specifier = node.moduleSpecifier.text;
    if (specifier.startsWith('.')) {
      const target = resolve(dirname(file), specifier);
      if (existsSync(target)) result += '\n' + graphBytes(target, seen);
    }
  }
  return result;
}
for (const name of Object.keys(libraryEntries)) {
  const size = gzipSync(graphBytes(resolve(projectRoot, `lib/${name}.js`))).length;
  results.push({
    entry: name,
    kind: 'JavaScript + chunks transitivos',
    gzip: size,
    limit: name === 'index' ? limits.rootJavaScriptGzip : limits.componentJavaScriptGzip,
  });
  if (name !== 'index')
    results.push({
      entry: `${name}/styles.css`,
      kind: 'CSS sem a base compartilhada',
      gzip: gzipSync(readFileSync(resolve(projectRoot, `lib/styles/${name}.css`))).length,
      limit: limits.componentCssGzip,
    });
}
for (const [entry, limit] of [
  ['styles.css', limits.fullCssGzip],
  ['base.css', limits.baseCssGzip],
])
  results.push({
    entry,
    kind: 'CSS com fontes',
    gzip: gzipSync(readFileSync(resolve(projectRoot, 'lib', entry))).length,
    limit,
  });
mkdirSync(resolve(projectRoot, 'artifacts'), { recursive: true });
writeFileSync(resolve(projectRoot, 'artifacts/package-size.json'), JSON.stringify(results, null, 2));
const failures = results.filter((result) => result.gzip > result.limit);
console.log(`${results.length} limites de tamanho conferidos; ${failures.length} excedidos.`);
if (failures.length) {
  console.error(failures);
  process.exitCode = 1;
}
