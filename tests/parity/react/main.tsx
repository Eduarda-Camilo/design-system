import { createRoot } from 'react-dom/client';
import '@fontsource/open-sans/400.css';
import '@fontsource/open-sans/600.css';
import '@fontsource/open-sans/700.css';
import '@material-symbols/font-300/rounded.css';
import '../../../dist/css/tokens.css';
import { Button } from '../../../src/components/Button';
import { TextInput } from '../../../src/components/TextInput';
import { Select } from '../../../src/components/Select';
import { Checkbox } from '../../../src/components/Checkbox';
import { Breadcrumbs } from '../../../src/components/Breadcrumbs';
import { Tabs } from '../../../src/components/Tabs';
import { Modal } from '../../../src/components/Modal';
import { Snackbar } from '../../../src/components/Snackbar';
import { Tag } from '../../../src/components/Tag';
import { HolographicGradients } from '../../../src/components/HolographicGradients';
import { Toggle } from '../../../src/components/Toggle';
import { Table, TableRow, TableCell, TableCellText } from '../../../src/components/Table';

// Mesmo tema do harness Vue: ?dark=1 e ?habilita=1 (o CSS do tema Habilita é carregado sob demanda)
const params = new URLSearchParams(location.search);
if (params.get('dark')) document.documentElement.dataset.theme = 'dark';
if (params.get('habilita')) await import('../../../themes/tema-habilita.css');

const g = { display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap', marginBottom: 24 } as const;
createRoot(document.getElementById('root')!).render(
  <div
    style={{
      padding: 24,
      background: 'var(--Background-Neutral-Neutral-50)',
      fontFamily: 'var(--Family-Brand)',
    }}
  >
    <div style={g} id="buttons">
      {(['lg', 'md', 'sm', 'xs'] as const).map((s) => (
        <Button key={s} size={s} variant="filled" data-p={`btn-filled-${s}`}>
          Salvar
        </Button>
      ))}
      {(['md'] as const).map((s) => (
        <Button key={s} size={s} variant="outline" data-p={`btn-outline-${s}`}>
          Salvar
        </Button>
      ))}
      <Button size="md" variant="subtle" data-p="btn-subtle-md">
        Salvar
      </Button>
      <Button size="md" variant="filled" disabled data-p="btn-disabled-md">
        Salvar
      </Button>
    </div>
    <div style={g}>
      {(['lg', 'md', 'sm'] as const).map((size) => (
        <div key={`i${size}`} data-p={`input-${size}`} style={{ width: 280 }}>
          <TextInput size={size} placeholder="Texto" aria-label="Texto" />
        </div>
      ))}
      <div data-p="input-error" style={{ width: 280 }}>
        <TextInput size="md" placeholder="Texto" aria-label="Erro" error />
      </div>
      {(['lg', 'md', 'sm'] as const).map((size) => (
        <div key={`s${size}`} data-p={`select-${size}`} style={{ width: 280 }}>
          <Select size={size} options={[{ value: 'a', label: 'Cidade A' }]} placeholder="Cidade" />
        </div>
      ))}
      <div data-p="checkbox-wrap">
        <Checkbox aria-label="Marcado" defaultChecked />
      </div>
      <div data-p="checkbox-off-wrap">
        <Checkbox aria-label="Desmarcado" />
      </div>
      <div data-p="toggle-wrap">
        <Toggle aria-label="Toggle" defaultChecked />
      </div>
      <Tag variant="success" data-p="tag-success">
        Sucesso
      </Tag>
      <Tag variant="neutral" data-p="tag-neutral">
        Neutro
      </Tag>
    </div>
    <div style={g} data-p="breadcrumb">
      <Breadcrumbs
        items={[
          { label: 'Cursos', href: '#' },
          { label: 'Tecnologia', href: '#' },
          { label: 'Desenvolvimento' },
        ]}
      />
    </div>
    <div style={g} data-p="tabs">
      <Tabs
        showIcon={false}
        defaultValue="a"
        tabs={[
          { id: 'a', label: 'Geral' },
          { id: 'b', label: 'Turmas' },
        ]}
      />
    </div>
    <div style={g}>
      <div data-p="snackbar-info">
        <Snackbar state="info" title="Título" description="Descrição curta da mensagem." actionLabel={null} />
      </div>
      <div data-p="snackbar-danger">
        <Snackbar
          state="danger"
          title="Título"
          description="Descrição curta da mensagem."
          actionLabel={null}
        />
      </div>
    </div>
    <div style={g} data-p="modal-wrap">
      <Modal
        title="Título"
        description="Descrição"
        primaryAction={{ label: 'Salvar' }}
        secondaryAction={{ label: 'Cancelar' }}
      >
        <p style={{ margin: 0 }}>Conteúdo</p>
      </Modal>
    </div>
    <div data-p="holo" style={{ width: 480 }}>
      <HolographicGradients static size="notebook" style={{ height: 120 }} />
    </div>
    <div data-p="holo-soft" style={{ width: 480 }}>
      <HolographicGradients static intensity="soft" size="notebook" style={{ height: 120 }} />
    </div>
    <div style={{ width: 640 }} data-p="table-wrap">
      <Table>
        <TableRow>
          <TableCell>
            <TableCellText title="Ana Souza" />
          </TableCell>
          <TableCell>
            <TableCellText title="Tecnologia" />
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell>
            <TableCellText title="Bruno Lima" />
          </TableCell>
          <TableCell>
            <TableCellText title="Saúde" />
          </TableCell>
        </TableRow>
      </Table>
    </div>
  </div>,
);
