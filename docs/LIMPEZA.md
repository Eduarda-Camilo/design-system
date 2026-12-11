# Limpeza de arquivos obsoletos

O dispositivo não permite apagar arquivos a partir daqui; a lista abaixo pode ser removida com segurança (nenhum import aponta para eles).

- `src/icons/symbols.tsx`, `src/icons/gen-symbols.mjs`, `src/icons/symbol-names.txt` e `tests/symbols.spec.ts` (ícones SVG gerados, substituídos pela fonte Material Symbols via `Icon`; `symbols.spec.ts` já é um stub com `test.skip`).
- `components/Button/Button.icons.css` e `components/Checkbox/Checkbox.icons.css` (máscaras SVG antigas, sem uso desde a migração para a fonte).
- `components/ProgressBar/ProgressBar.legacy.css` (CSS antigo sem uso).
- `docs/auditoria-figma.md` e `componentes-figma.txt`, se existir (desatualizados; apontam para outro arquivo do Figma).
- Pastas vazias: nenhuma no projeto atual (conferido com `find -empty`).
