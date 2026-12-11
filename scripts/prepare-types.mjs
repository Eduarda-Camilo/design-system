import { readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve, relative, dirname } from 'node:path';
import { projectRoot } from './library-entries.mjs';

const esmRoot = resolve(projectRoot, 'lib/types');
const cjsRoot = resolve(projectRoot, 'lib/types-cjs');
function visit(folder) {
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    const file = resolve(folder, entry.name);
    if (entry.isDirectory()) {
      visit(file);
      continue;
    }
    if (!entry.name.endsWith('.d.ts')) continue;
    const content = readFileSync(file, 'utf8')
      .replace(/^import\s+['"][^'"]+\.css['"];?\s*$/gm, '')
      .replace(/(from\s+|import\s*\()(['"])(\.[^'"]+)\2/g, (match, prefix, quote, specifier) => {
        const target = resolve(dirname(file), specifier);
        if (existsSync(`${target}.d.ts`)) return `${prefix}${quote}${specifier}.js${quote}`;
        if (existsSync(resolve(target, 'index.d.ts')))
          return `${prefix}${quote}${specifier}/index.js${quote}`;
        return match;
      });
    writeFileSync(file, content);
    const copy = resolve(cjsRoot, relative(esmRoot, file));
    mkdirSync(dirname(copy), { recursive: true });
    writeFileSync(copy, content);
  }
}
visit(esmRoot);
mkdirSync(cjsRoot, { recursive: true });
writeFileSync(resolve(cjsRoot, 'package.json'), '{"type":"commonjs"}\n');
console.log('Declarações preparadas para consumidores ESM e CommonJS.');
