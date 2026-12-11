import { Icon } from '../../icons/Icon';
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import '../../../components/ScrollBars/ScrollBars.css';
import '../../../components/DataViz/DataViz.css';
import { cx } from '../../utils';

/** Cores das séries (tokens Dashboard/Primary do Figma). */
export const SERIES_COLORS = ['var(--Dashboard-Primary-Primary-900)', 'var(--Dashboard-Primary-Primary-600)', 'var(--Dashboard-Primary-Primary-500)', 'var(--Dashboard-Primary-Primary-300)', 'var(--Dashboard-Primary-Primary-200)'];
const color = (i: number, c?: string) => c ?? SERIES_COLORS[i % SERIES_COLORS.length];
const dot = (c: string): CSSProperties => ({ ['--dv-c' as string]: c });

export interface Series { name: string; color?: string }
export interface ChartCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: ReactNode;
  subtitle?: ReactNode;
  /** Séries exibidas na legenda ao lado do subtítulo. */
  legend?: Series[];
  narrow?: boolean;
}
/** Cartão base dos gráficos (Figma: Data Viz, 1228×400 ou 301×400). */
export function ChartCard({ title, subtitle, legend, narrow, className, children, ...rest }: ChartCardProps) {
  return (
    <section className={cx('dv-card', narrow && 'dv-card--narrow', className)} {...rest}>
      <header className="dv-card__head">
        <h3 className="dv-card__title">{title}</h3>
        <div className="dv-card__subrow">
          {subtitle && <p className="dv-card__subtitle">{subtitle}</p>}
          {legend && <ul className="dv-legend" aria-label="Legenda">{legend.map((s, i) => <li key={s.name} className="dv-legend__item"><span className="dv-legend__dot" style={dot(color(i, s.color))} />{s.name}</li>)}</ul>}
        </div>
      </header>
      <div className="dv-card__body">{children}</div>
    </section>
  );
}

export interface CartesianProps extends Omit<ChartCardProps, 'legend' | 'children'> {
  /** Categorias do eixo X (ex.: meses). */
  categories: string[];
  /** Séries com um valor por categoria. */
  series: (Series & { values: number[] })[];
  /** Largura do desenho (padrão 1127, como no Figma). */
  plotWidth?: number;
  formatY?: (v: number) => string;
}
const PH = 264;
function scale(series: { values: number[] }[], allowNeg: boolean) {
  const all = series.flatMap((s) => s.values);
  const max = Math.max(...all, 1); const min = allowNeg ? Math.min(...all, 0) : 0;
  const nice = (v: number) => { const p = 10 ** Math.floor(Math.log10(Math.abs(v) || 1)); return Math.ceil(v / p) * p; };
  const hi = nice(max); const lo = allowNeg && min < 0 ? -nice(-min) : 0;
  return { hi, lo, y: (v: number) => PH - ((v - lo) / (hi - lo)) * PH, ticks: [hi, hi * 0.75 + lo * 0.25, (hi + lo) / 2, hi * 0.25 + lo * 0.75, lo] };
}
function Frame({ children, ticks, categories, formatY, plotWidth, label }: { children: ReactNode; ticks: number[]; categories: string[]; formatY: (v: number) => string; plotWidth: number; label: string }) {
  return (
    <>
      <div className="dv-plot">
        <div className="dv-yaxis" aria-hidden="true">{ticks.map((t, i) => <span key={i}>{formatY(t)}</span>)}</div>
        <svg className="dv-svg" viewBox={`0 0 ${plotWidth} ${PH}`} preserveAspectRatio="none" role="img" aria-label={label}>
          {ticks.map((_, i) => <line key={i} className="dv-grid" x1="0" x2={plotWidth} y1={(PH / 4) * i} y2={(PH / 4) * i} vectorEffect="non-scaling-stroke" />)}
          {children}
        </svg>
      </div>
      <div className="dv-xaxis" aria-hidden="true">{categories.map((c) => <span key={c}>{c}</span>)}</div>
    </>
  );
}
const fmt = (v: number) => (Math.abs(v) >= 1000 ? `${Math.round(v / 100) / 10}k` : String(Math.round(v * 10) / 10));

/** Gráfico de barras (Figma: 1–4 séries; `negative` para valores negativos). */
export function BarChart({ categories, series, plotWidth = 1127, formatY = fmt, negative, title, subtitle, ...rest }: CartesianProps & { negative?: boolean }) {
  const sc = scale(series, !!negative); const n = categories.length; const slot = plotWidth / n; const bw = Math.min(48, (slot * 0.7) / series.length);
  const zero = sc.y(0);
  return (
    <ChartCard title={title} subtitle={subtitle} legend={series} {...rest}>
      <Frame ticks={sc.ticks} categories={categories} formatY={formatY} plotWidth={plotWidth} label={`${title}: gráfico de barras`}>
        {categories.map((c, ci) => series.map((s, si) => {
          const v = s.values[ci]; const y = sc.y(v); const x = slot * ci + slot / 2 - (bw * series.length) / 2 + bw * si;
          return <rect key={`${c}-${si}`} data-bar x={x} width={bw} y={Math.min(y, zero)} height={Math.abs(zero - y)} rx="4" fill={color(si, s.color)}><title>{`${s.name} · ${c}: ${v}`}</title></rect>;
        }))}
      </Frame>
    </ChartCard>
  );
}

const points = (vals: number[], y: (v: number) => number, w: number) => vals.map((v, i) => [(w / vals.length) * (i + 0.5), y(v)] as const);
/** Gráfico de linhas (1–3 séries). */
export function LineChart({ categories, series, plotWidth = 1127, formatY = fmt, title, subtitle, ...rest }: CartesianProps) {
  const sc = scale(series, false);
  return (
    <ChartCard title={title} subtitle={subtitle} legend={series} {...rest}>
      <Frame ticks={sc.ticks} categories={categories} formatY={formatY} plotWidth={plotWidth} label={`${title}: gráfico de linhas`}>
        {series.map((s, si) => {
          const p = points(s.values, sc.y, plotWidth);
          return <g key={s.name} data-line><polyline fill="none" stroke={color(si, s.color)} strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" points={p.map((q) => q.join(',')).join(' ')} />
            {p.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4" fill={color(si, s.color)}><title>{`${s.name} · ${categories[i]}: ${s.values[i]}`}</title></circle>)}</g>;
        })}
      </Frame>
    </ChartCard>
  );
}
/** Gráfico de área (2–3 séries). */
export function AreaChart({ categories, series, plotWidth = 1127, formatY = fmt, title, subtitle, ...rest }: CartesianProps) {
  const sc = scale(series, false);
  return (
    <ChartCard title={title} subtitle={subtitle} legend={series} {...rest}>
      <Frame ticks={sc.ticks} categories={categories} formatY={formatY} plotWidth={plotWidth} label={`${title}: gráfico de área`}>
        {series.map((s, si) => {
          const p = points(s.values, sc.y, plotWidth); const c = color(si, s.color);
          const d = `M${p[0][0]},${PH} ${p.map((q) => `L${q.join(',')}`).join(' ')} L${p[p.length - 1][0]},${PH} Z`;
          return <g key={s.name} data-area><path d={d} fill={c} fillOpacity="0.25" /><polyline fill="none" stroke={c} strokeWidth="2" vectorEffect="non-scaling-stroke" points={p.map((q) => q.join(',')).join(' ')} /></g>;
        })}
      </Frame>
    </ChartCard>
  );
}

export interface Slice { label: string; value: number; color?: string }
const arc = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const p = (a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  const [x0, y0] = p(a0); const [x1, y1] = p(a1);
  return `M${cx},${cy} L${x0},${y0} A${r},${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1},${y1} Z`;
};
/** Gráfico de pizza: `pie` (com preenchimento), `donut` (sem preenchimento, com anel) ou `half` (meia pizza). */
export function PieChart({ data, variant = 'pie', title, subtitle }: { data: Slice[]; variant?: 'pie' | 'donut' | 'half'; title: ReactNode; subtitle?: ReactNode }) {
  const total = data.reduce((a, b) => a + b.value, 0) || 1; const half = variant === 'half'; const span = half ? Math.PI : Math.PI * 2; const start = half ? Math.PI : -Math.PI / 2;
  let a = start;
  return (
    <ChartCard narrow title={title} subtitle={subtitle} style={half ? { height: 264 } : undefined}>
      <div className="dv-center">
        <svg width="200" height={half ? 100 : 200} viewBox={half ? '0 0 200 100' : '0 0 200 200'} role="img" aria-label={`${title}: gráfico de pizza`}>
          {data.map((d, i) => { const a1 = a + (d.value / total) * span; const path = arc(100, 100, 100, a, a1); a = a1; return <path key={d.label} data-slice d={path} fill={color(i, d.color)}><title>{`${d.label}: ${d.value}`}</title></path>; })}
          {variant === 'donut' && <circle cx="100" cy="100" r="58" fill="var(--Background-Neutral-Neutral-50)" />}
        </svg>
        {!half && <ul className="dv-list scrollbar scrollbar--vertical" aria-label="Legenda">{data.map((d, i) => <li key={d.label} className="dv-legend__item"><span className="dv-legend__dot" style={dot(color(i, d.color))} />{d.label} · {Math.round((d.value / total) * 100)}%</li>)}</ul>}
      </div>
    </ChartCard>
  );
}

/** Gráfico radar (um polígono por série). */
export function RadarChart({ axes, series, max, title, subtitle }: { axes: string[]; series: { name: string; values: number[]; color?: string }[]; max?: number; title: ReactNode; subtitle?: ReactNode }) {
  const top = max ?? Math.max(...series.flatMap((s) => s.values), 1); const n = axes.length; const R = 80; const c = 110;
  const pt = (i: number, v: number) => { const ang = -Math.PI / 2 + (i / n) * Math.PI * 2; return [c + (R * v) / top * Math.cos(ang), c + (R * v) / top * Math.sin(ang)]; };
  return (
    <ChartCard narrow title={title} subtitle={subtitle}>
      <div className="dv-center">
        <svg width="242" height="225" viewBox="0 0 220 220" role="img" aria-label={`${title}: gráfico radar`}>
          {[0.25, 0.5, 0.75, 1].map((k) => <polygon key={k} fill="none" className="dv-grid" points={axes.map((_, i) => pt(i, top * k).join(',')).join(' ')} />)}
          {axes.map((a, i) => { const [x, y] = pt(i, top * 1.18); return <text key={a + i} x={x} y={y} textAnchor="middle" dominantBaseline="middle" className="dv-svg-label">{a}</text>; })}
          {series.map((s, si) => <polygon key={s.name} data-radar points={s.values.map((v, i) => pt(i, v).join(',')).join(' ')} fill={color(si, s.color)} fillOpacity="0.3" stroke={color(si, s.color)} strokeWidth="2" />)}
        </svg>
      </div>
    </ChartCard>
  );
}

/** Gráfico de barras radiais (anéis concêntricos). */
export function RadialBarChart({ data, max = 100, title, subtitle }: { data: Slice[]; max?: number; title: ReactNode; subtitle?: ReactNode }) {
  return (
    <ChartCard narrow title={title} subtitle={subtitle}>
      <div className="dv-center">
        <svg width="200" height="200" viewBox="0 0 200 200" role="img" aria-label={`${title}: gráfico de barras radiais`}>
          {data.map((d, i) => { const r = 92 - i * 16; const len = 2 * Math.PI * r; const f = Math.min(1, d.value / max);
            return <g key={d.label} data-ring><circle cx="100" cy="100" r={r} fill="none" stroke="var(--Background-Neutral-Overlay-Neutral-Overlay-50)" strokeWidth="10" />
              <circle cx="100" cy="100" r={r} fill="none" stroke={color(i, d.color)} strokeWidth="10" strokeLinecap="round" strokeDasharray={`${len * f} ${len}`} transform="rotate(-90 100 100)"><title>{`${d.label}: ${d.value}`}</title></circle></g>; })}
        </svg>
        <ul className="dv-list scrollbar scrollbar--vertical" aria-label="Legenda">{data.map((d, i) => <li key={d.label} className="dv-legend__item"><span className="dv-legend__dot" style={dot(color(i, d.color))} />{d.label} · {d.value}</li>)}</ul>
      </div>
    </ChartCard>
  );
}

/** Painel de Métricas (Figma: Variant = Up | Down). */
export function MetricCard({ title, value, delta, trend = 'up', className, ...rest }: Omit<HTMLAttributes<HTMLDivElement>, 'title'> & { title: ReactNode; value: ReactNode; delta?: ReactNode; trend?: 'up' | 'down' }) {
  return (
    <div className={cx('dv-metric', `dv-metric--${trend}`, className)} {...rest}>
      <h3 className="dv-card__title">{title}</h3>
      <p className="dv-metric__amount">{value}</p>
      {delta !== undefined && <div className="dv-metric__delta"><span className="dv-metric__badge"><Icon size={14} name={trend === 'up' ? 'arrow_upward' : 'arrow_downward'} style={{ display: 'inline-block', backgroundColor: 'currentColor' }} />{delta}</span><span className="visually-hidden">{trend === 'up' ? 'em alta' : 'em queda'}</span></div>}
    </div>
  );
}

/** Stacked progress bar: segmentos proporcionais com legenda. */
export function StackedProgress({ segments, title, subtitle }: { segments: Slice[]; title: ReactNode; subtitle?: ReactNode }) {
  const total = segments.reduce((a, b) => a + b.value, 0) || 1;
  return (
    <ChartCard title={title} subtitle={subtitle} style={{ width: 558, height: 'auto' }}>
      <div className="dv-stacked__bar" role="img" aria-label={`${title}: ${segments.map((s) => `${s.label} ${Math.round((s.value / total) * 100)}%`).join(', ')}`}>
        {segments.map((s, i) => <span key={s.label} data-seg className="dv-stacked__seg" style={{ ...dot(color(i, s.color)), width: `${(s.value / total) * 100}%` }} />)}
      </div>
      <ul className="dv-legend" aria-label="Legenda">{segments.map((s, i) => <li key={s.label} className="dv-legend__item"><span className="dv-legend__dot" style={dot(color(i, s.color))} />{s.label} · {Math.round((s.value / total) * 100)}%</li>)}</ul>
    </ChartCard>
  );
}

/** Top Courses Card: ranking (Figma: Ranking = Default | Label only | Describe only). */
export function TopCourses({ items, title, subtitle, ranking = 'default' }: { items: { label: string; description?: string; value: number }[]; title: ReactNode; subtitle?: ReactNode; ranking?: 'default' | 'label' | 'describe' }) {
  return (
    <ChartCard narrow title={title} subtitle={subtitle} style={{ width: 376, height: 'auto', minHeight: 468 }}>
      <ol className="dv-rank">
        {items.map((it, i) => (
          <li key={it.label} className="dv-rank__item">
            <span className="dv-rank__pos">{i + 1}</span>
            <span className="dv-rank__label">{ranking !== 'describe' && it.label}{ranking !== 'label' && it.description ? ` ${ranking === 'describe' ? '' : '· '}${it.description}` : ''}</span>
            <span className="dv-rank__value">{it.value}</span>
          </li>
        ))}
      </ol>
    </ChartCard>
  );
}
