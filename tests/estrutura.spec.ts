import { test, expect } from '@playwright/test';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

/* Guarda estrutural (sem navegador): impede que voltem cores, fontes, tamanhos de texto e controles crus fora da lista de exceções.
   Se uma exceção nova for realmente necessária, acrescente-a abaixo COM o motivo, e registre em docs/AUDITORIA-ESTRUTURAL.md. */
const walk = (d: string, ext: string[]): string[] => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p, ext) : ext.some((e) => p.endsWith(e)) ? [p] : []; });
const css = walk('components', ['.css']).filter((f) => !f.includes('.legacy.'));
const tsx = walk('src', ['.tsx', '.ts']);
const clean = (s: string) => s.replace(/\/\*[\s\S]*?\*\//g, '');

test('CSS: nenhuma cor fixa (hex/rgb/hsl); só tokens. Exceção: máscaras #000/#fff (Avatar, Button), que não pintam nada', () => {
  const bad: string[] = [];
  for (const f of css) for (const [i, l] of clean(readFileSync(f, 'utf8')).split('\n').entries()) {
    if (/#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/.test(l) && !/mask|linear-gradient\(#fff 0 0\)|, #000 calc/.test(l)) bad.push(`${f}:${i + 1}`);
  }
  expect(bad).toEqual([]);
});

test('TSX/TS: nenhuma cor fixa em estilos inline', () => {
  const bad = tsx.filter((f) => /['"`]#[0-9a-fA-F]{3,8}['"`]|rgba?\(/.test(clean(readFileSync(f, 'utf8'))));
  expect(bad).toEqual([]);
});

test('Fontes: família só por token (--Family-Brand); exceções: Neo Sans Pro (NAI), Material Symbols (ícones), monoespaçada do código', () => {
  const bad: string[] = [];
  for (const f of css) for (const [i, l] of clean(readFileSync(f, 'utf8')).split('\n').entries()) {
    if (/font-family|font:/.test(l) && /Open Sans|Arial|Helvetica|Roboto|Inter\b/.test(l)) bad.push(`${f}:${i + 1}`);
  }
  for (const f of tsx) if (/fontFamily/.test(readFileSync(f, 'utf8'))) bad.push(f);
  expect(bad).toEqual([]);
});

test('Texto: tamanho, altura de linha e peso por token (nada de font: 600 14px/20px)', () => {
  const bad: string[] = [];
  for (const f of css) for (const [i, l] of clean(readFileSync(f, 'utf8')).split('\n').entries()) {
    if (/font:\s*(\d{3}\s+)?\d+px\//.test(l) || /font-weight:\s*(400|600|700)\b/.test(l)) bad.push(`${f}:${i + 1}`);
  }
  expect(bad).toEqual([]);
});

/* Controles crus (button/input/select/textarea) por arquivo: a contagem de hoje é o teto. Motivos de cada exceção em docs/AUDITORIA-ESTRUTURAL.md.
   Para usar um controle cru novo, reuse Button/IconButton/ActionIcon/Checkbox/Toggle/TextInput etc.; só aumente aqui com justificativa. */
const RAW_MAX: Record<string, number> = {
  "src/components/Tabs/Tabs.tsx": 1,
  "src/components/Pagination/Pagination.tsx": 2,
  "src/components/Calendar/Calendar.tsx": 2,
  "src/components/Button/Button.tsx": 1,
  "src/components/Button/IconButton.tsx": 1,
  "src/components/Button/ActionIcon.tsx": 1,
  "src/components/Avatar/Avatar.tsx": 1,
  "src/components/NumberButton/NumberButton.tsx": 2,
  "src/components/DatePicker/DatePicker.tsx": 1,
  "src/components/Header/Header.tsx": 5,
  "src/components/Sidebar/Sidebar.tsx": 2,
  "src/components/Collapse/Collapse.tsx": 1,
  "src/components/Breadcrumbs/Breadcrumbs.tsx": 1,
  "src/components/Segmented/Segmented.tsx": 1,
  "src/components/Stepper/Stepper.tsx": 1,
  "src/components/Search/Search.tsx": 2,
  "src/components/Chat/Chat.tsx": 10,
  "src/components/Footer/Footer.tsx": 1,
  "src/components/Toggle/Toggle.tsx": 2,
  "src/components/SliderDots/SliderDots.tsx": 1,
  "src/components/Select/Select.tsx": 1,
  "src/components/RichTextEditor/RichTextEditor.tsx": 4,
  "src/components/TextArea/TextArea.tsx": 1,
  "src/components/UploadFile/UploadFile.tsx": 2,
  "src/components/PasswordInput/PasswordInput.tsx": 1,
  "src/components/Table/Table.tsx": 1,
  "src/components/Snackbar/Snackbar.tsx": 1,
  "src/components/TextInput/TextInput.tsx": 1,
  "src/components/TimePicker/TimePicker.tsx": 3,
  "src/components/Checkbox/Checkbox.tsx": 2,
  "src/components/Checkbox/Radio.tsx": 1
};
test('Reuso: nenhum controle cru novo fora da lista de exceções', () => {
  const over: string[] = [];
  for (const f of tsx) {
    const k = f.replace(/\\/g, '/');
    const n = (readFileSync(f, 'utf8').match(/<(button|input|select|textarea)\b/g) ?? []).length;
    if (n > (RAW_MAX[k] ?? 0)) over.push(`${k}: ${n} > ${RAW_MAX[k] ?? 0}`);
  }
  expect(over).toEqual([]);
});

test('Exports: todo componente de src/components está exportado em src/index.ts', () => {
  const idx = readFileSync('src/index.ts', 'utf8');
  const miss = readdirSync('src/components').filter((d) => statSync(join('src/components', d)).isDirectory() && !idx.includes(`components/${d}`));
  expect(miss).toEqual([]);
});

test('Tokens: todo var(--…) usado nos componentes existe em dist/css ou é definido no próprio componente', () => {
  const defs = new Set<string>();
  for (const f of walk('dist/css', ['.css'])) for (const m of readFileSync(f, 'utf8').matchAll(/(--[A-Za-z0-9_-]+)\s*:/g)) defs.add(m[1]);
  const files = [...css, ...tsx.filter((f) => f.endsWith('.tsx'))];
  for (const f of files) for (const m of readFileSync(f, 'utf8').matchAll(/(--[A-Za-z0-9_-]+)\s*:/g)) defs.add(m[1]);
  const bad: string[] = [];
  const dynamic = new Set(['--btn-icon', '--checkbox-icon', '--dv-c', '--holo-blur']); // definidas em tempo de execução (estilo inline)
  for (const f of files) for (const m of clean(readFileSync(f, 'utf8')).matchAll(/var\((--[A-Za-z0-9_-]+)/g)) if (!defs.has(m[1]) && !dynamic.has(m[1]) && !m[1].endsWith('-')) bad.push(`${f}: ${m[1]}`);
  expect([...new Set(bad)]).toEqual([]);
});
