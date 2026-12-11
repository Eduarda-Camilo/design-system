import { createRoot } from 'react-dom/client';
import { useState } from 'react';
import {
  Button, ActionIcon, Tag, Checkbox, Radio, RadioGroup, CheckboxGroup, ScrollArea, Avatar, AvatarGroup, Theme,
  type ButtonVariant, type ButtonSize, type TagVariant,
} from '../src';

const variants: ButtonVariant[] = ['filled', 'outline', 'subtle', 'light', 'ia'];
const sizes: ButtonSize[] = ['lg', 'md', 'sm', 'xs'];
const tags: TagVariant[] = ['success', 'info', 'warning', 'danger', 'neutral', 'outline'];

const h2 = { font: '600 18px "Open Sans"', margin: '32px 0 12px', color: 'var(--Text-Neutral-Neutral-900)' } as const;
const row = { display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' } as const;

function App() {
  const [dark, setDark] = useState(false);
  const [pick, setPick] = useState('b');
  const [tick, setTick] = useState(true);
  return (
    <Theme mode={dark ? 'dark' : 'light'} style={{ minHeight: '100vh', padding: 32, background: 'var(--Background-Neutral-Neutral-50)', fontFamily: 'var(--Family-Brand)' }}>
      <div style={row}>
        <h1 style={{ font: '700 24px "Open Sans"', color: 'var(--Text-Neutral-Neutral-950)' }}>Design System SENAI BR · React</h1>
        <Button variant="outline" size="sm" onClick={() => setDark(!dark)}>{dark ? 'Tema Light' : 'Tema Dark'}</Button>
      </div>
      <p style={{ color: 'var(--Text-Neutral-Neutral-700)' }}>Passe o mouse, clique e use Tab: os estados são reais (:hover, :active, :focus-visible, disabled).</p>

      <h2 style={h2}>Button</h2>
      {variants.map((v) => (
        <div key={v} style={{ ...row, marginBottom: 12 }}>
          {sizes.map((s) => <Button key={s} variant={v} size={s}>{v} {s}</Button>)}
          <Button variant={v} iconPosition="left">Ícone</Button>
          <Button variant={v} iconPosition="right">Ícone</Button>
          <Button variant={v} disabled>Disabled</Button>
        </div>
      ))}

      <h2 style={h2}>Action Icon</h2>
      {variants.map((v) => (
        <div key={v} style={{ ...row, marginBottom: 12 }}>
          {sizes.map((s) => <ActionIcon key={s} variant={v} size={s} aria-label="Adicionar" />)}
          <ActionIcon variant={v} aria-label="Adicionar" disabled />
        </div>
      ))}

      <h2 style={h2}>Tags</h2>
      <div style={row}>{tags.map((t) => <Tag key={t} variant={t} iconLeft iconRight>Text Content</Tag>)}</div>
      <div style={{ ...row, marginTop: 8 }}>{tags.map((t) => <Tag key={t} variant={t} fill="overlay-200">Text Content</Tag>)}</div>

      <h2 style={h2}>Checkbox e Radio</h2>
      <div style={{ ...row, alignItems: 'flex-start', gap: 48 }}>
        <CheckboxGroup>
          <Checkbox label="Controlado" checked={tick} onChange={(e) => setTick(e.target.checked)} />
          <Checkbox label="Box à direita" boxSide="right" />
          <Checkbox label="Desabilitado" disabled />
          <Checkbox aria-label="Sem texto" />
        </CheckboxGroup>
        <RadioGroup aria-label="Opções">
          {['a', 'b', 'c'].map((v) => (
            <Radio key={v} name="demo" value={v} label={`Opção ${v.toUpperCase()}`} checked={pick === v} onChange={() => setPick(v)} />
          ))}
          <Radio name="demo2" label="Desabilitado" disabled />
        </RadioGroup>
      </div>

      <h2 style={h2}>Scroll bars</h2>
      <div style={row}>
        <ScrollArea orientation="vertical" style={{ width: 200, height: 120 }}>
          {Array.from({ length: 20 }, (_, i) => <p key={i} style={{ color: 'var(--Text-Neutral-Neutral-900)' }}>Linha {i + 1}</p>)}
        </ScrollArea>
      </div>

      <h2 style={h2}>Avatar</h2>
      <div style={{ ...row, gap: 24 }}>
        {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => <Avatar key={s} size={s} initials="N" />)}
        <Avatar size="lg" initials="N" selected />
        <Avatar size="lg" initials="N" notification />
        <Avatar size="lg" initials="N" onRemove={() => alert('remover')} style={{ marginRight: 40 }} />
        <AvatarGroup extra={3}><Avatar initials="C" /><Avatar initials="B" /><Avatar initials="A" /></AvatarGroup>
      </div>
    </Theme>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
