import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import {
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  realpathSync,
  rmdirSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs';
import { relative, resolve, sep } from 'node:path';
import { projectRoot } from './library-entries.mjs';

const artifacts = resolve(projectRoot, 'artifacts');
mkdirSync(artifacts, { recursive: true });
const normalized = (file) => relative(projectRoot, file).replaceAll('\\', '/');
const json = (name, value) => writeFileSync(resolve(artifacts, name), JSON.stringify(value, null, 2) + '\n');
function files(folder) {
  if (!existsSync(folder)) return [];
  return readdirSync(folder, { withFileTypes: true })
    .flatMap((entry) => {
      const path = resolve(folder, entry.name);
      assert.ok(!entry.isSymbolicLink(), `Não seguir symlink: ${path}`);
      return entry.isDirectory() ? files(path) : [path];
    })
    .sort();
}
const mode = process.argv[2];
if (mode === 'snapshot') {
  const phase = process.argv[3];
  assert.ok(['before', 'after'].includes(phase));
  const protectedFiles = [
    ...files(resolve(projectRoot, 'lib')),
    ...files(resolve(projectRoot, 'dist')),
    ...files(resolve(projectRoot, 'variables')),
    ...files(resolve(projectRoot, 'src')),
    ...files(resolve(projectRoot, 'components')).filter((file) => !file.endsWith('.legacy.css')),
    ...files(resolve(projectRoot, 'tests')).filter((file) => !file.endsWith(`${sep}symbols.spec.ts`)),
  ];
  const hashes = Object.fromEntries(
    protectedFiles.map((file) => [
      normalized(file),
      createHash('sha256').update(readFileSync(file)).digest('hex'),
    ]),
  );
  json(`cleanup-${phase}.json`, hashes);
  console.log(`${phase}: ${protectedFiles.length} arquivos protegidos/build registrados.`);
} else if (mode === 'remove') {
  const componentRoot = realpathSync(resolve(projectRoot, 'components'));
  const legacy = files(componentRoot).filter((file) => file.endsWith('.legacy.css'));
  assert.equal(legacy.length, 19, 'Revisar inventário se houver novos candidatos.');
  const sources = ['src', 'playground', 'tests', 'scripts', '.storybook']
    .flatMap((folder) => files(resolve(projectRoot, folder)))
    .filter(
      (file) =>
        /\.(?:[cm]?[jt]sx?|html|css)$/.test(file) &&
        file !== resolve(projectRoot, 'scripts/cleanup-project.mjs'),
    );
  const references = [];
  for (const file of [...sources, ...files(componentRoot).filter((file) => !file.endsWith('.legacy.css'))]) {
    const content = readFileSync(file, 'utf8')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/^\s*\/\/.*$/gm, '');
    if (/\.legacy\.css\b|(?:from\s*|import\s*|require\s*\()\s*['"][^'"]*icons\/symbols/.test(content))
      references.push(normalized(file));
  }
  assert.deepEqual(references, [], 'Há dependências executáveis dos arquivos obsoletos.');
  const obsoleteTest = resolve(projectRoot, 'tests/symbols.spec.ts');
  assert.match(
    readFileSync(obsoleteTest, 'utf8'),
    /test\.skip\('obsoleto: substituído por tests\/icons\.spec\.ts'/,
  );
  const candidates = [...legacy, obsoleteTest];
  // Validar todos os alvos absolutos antes da primeira remoção. Apenas unlink, sem delete recursivo.
  const workspace = realpathSync(projectRoot);
  for (const file of candidates) {
    assert.ok(realpathSync(file).startsWith(workspace + sep));
    assert.ok(!lstatSync(file).isSymbolicLink());
    assert.ok(file === obsoleteTest || realpathSync(file).startsWith(componentRoot + sep));
  }
  for (const file of candidates) unlinkSync(file);
  const emptyDirectories = [];
  function removeEmpty(folder) {
    for (const entry of readdirSync(folder, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const child = resolve(folder, entry.name);
      assert.ok(!entry.isSymbolicLink() && realpathSync(child).startsWith(componentRoot + sep));
      removeEmpty(child);
      if (readdirSync(child).length === 0) {
        rmdirSync(child);
        emptyDirectories.push(normalized(child));
      }
    }
  }
  removeEmpty(componentRoot);
  json('cleanup-removed.json', {
    files: candidates.map(normalized),
    emptyDirectories,
    executableReferences: references,
  });
  console.log(
    `${candidates.length} arquivos sem uso e ${emptyDirectories.length} diretórios vazios removidos.`,
  );
} else if (mode === 'compare') {
  const before = JSON.parse(readFileSync(resolve(artifacts, 'cleanup-before.json'), 'utf8'));
  const after = JSON.parse(readFileSync(resolve(artifacts, 'cleanup-after.json'), 'utf8'));
  const differences = [...new Set([...Object.keys(before), ...Object.keys(after)])].filter(
    (file) => before[file] !== after[file],
  );
  json('cleanup-comparison.json', { files: Object.keys(before).length, differences });
  assert.deepEqual(differences, [], 'A limpeza alterou arquivos protegidos ou artefatos do build.');
  console.log(`Limpeza: ${Object.keys(before).length} arquivos/builds idênticos byte a byte.`);
} else {
  throw new Error('Use snapshot before|after, remove ou compare.');
}
