import { useState } from 'react';
import { Button } from '@eduarda.camilo/design-system/button';
import { Modal } from '@eduarda.camilo/design-system/modal';
import { RichTextEditor } from '@eduarda.camilo/design-system/rich-text-editor';
import { Theme } from '@eduarda.camilo/design-system/theme';

export function App() {
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  const [open, setOpen] = useState(false);
  const [saves, setSaves] = useState(0);
  return (
    <Theme mode={mode} className="consumer-page">
      <main>
        <h1>Consumo do pacote DN</h1>
        <p>Instalado do arquivo .tgz, com estilos e fontes do pacote.</p>
        <div className="consumer-actions">
          <Button startIcon="save" onClick={() => setSaves((current) => current + 1)}>
            Salvar
          </Button>
          <Button variant="outline" onClick={() => setOpen(true)}>
            Abrir modal
          </Button>
          <Button
            variant="subtle"
            onClick={() => setMode((current) => (current === 'light' ? 'dark' : 'light'))}
          >
            Alternar tema
          </Button>
        </div>
        <output id="consumer-saves" aria-live="polite">
          Salvamentos: {saves}
        </output>
        <section aria-labelledby="editor-heading">
          <h2 id="editor-heading">Editor de texto</h2>
          <RichTextEditor label="Descrição" defaultValue="<p>Texto do pacote instalado.</p>" />
        </section>
        {open && (
          <Modal
            title="Exemplo instalado"
            description="Modal do pacote local."
            overlay
            onClose={() => setOpen(false)}
            primaryAction={{ label: 'Concluir', onClick: () => setOpen(false) }}
          >
            Conteúdo do modal.
          </Modal>
        )}
      </main>
    </Theme>
  );
}
