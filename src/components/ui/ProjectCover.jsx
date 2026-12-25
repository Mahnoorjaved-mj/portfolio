// Designed, theme-aware cover illustrations for projects without a screenshot.
// Purely decorative shapes: no real data, numbers or text claims.

const C = {
  surface: 'var(--color-surface)',
  panel: 'var(--color-surface-2)',
  line: 'var(--color-line)',
  muted: 'var(--color-chart-2)',
  accent: 'var(--color-accent)',
}

const path = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ')

function Frame({ children }) {
  return (
    <>
      <rect width="320" height="200" fill={C.panel} />
      <rect x="10" y="10" width="300" height="180" rx="10" fill={C.surface} stroke={C.line} />
      {children}
    </>
  )
}

function MarketLens() {
  // Kept inside the chart box (x 68–222).
  const line = [
    [76, 120],
    [92, 112],
    [108, 116],
    [124, 100],
    [140, 104],
    [156, 70],
    [172, 96],
    [188, 88],
  ]
  const forecast = [
    [188, 88],
    [202, 80],
    [214, 72],
  ]
  const band = [
    [188, 88],
    [202, 72],
    [214, 62],
    [214, 88],
    [202, 92],
  ]
  return (
    <Frame>
      {/* sidebar */}
      <rect x="18" y="18" width="42" height="164" rx="6" fill={C.panel} />
      {[30, 46, 62, 78].map((y, i) => (
        <rect
          key={y}
          x="26"
          y={y}
          width={i === 0 ? 26 : 20}
          height="6"
          rx="3"
          fill={i === 0 ? C.accent : C.line}
        />
      ))}
      {/* KPI tiles */}
      {[68, 148, 228].map((x, i) => (
        <g key={x}>
          <rect x={x} y="18" width="74" height="34" rx="6" fill={C.panel} />
          <rect x={x + 8} y="26" width="28" height="4" rx="2" fill={C.line} />
          <rect
            x={x + 8}
            y="36"
            width={[44, 36, 50][i]}
            height="8"
            rx="3"
            fill={i === 1 ? C.accent : C.muted}
          />
        </g>
      ))}
      {/* line chart with forecast band */}
      <rect x="68" y="60" width="154" height="78" rx="6" fill={C.panel} />
      <path d={`${path(band)} Z`} fill={C.accent} opacity="0.15" />
      <path
        d={path(line)}
        fill="none"
        stroke={C.accent}
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d={path(forecast)}
        fill="none"
        stroke={C.accent}
        strokeWidth="2.5"
        strokeDasharray="4 4"
        strokeLinecap="round"
      />
      <circle cx="156" cy="70" r="6" fill="none" stroke={C.accent} strokeWidth="1.5" opacity="0.6" />
      {/* bar chart */}
      <rect x="230" y="60" width="72" height="78" rx="6" fill={C.panel} />
      {[30, 44, 36, 52, 46].map((h, i) => (
        <rect
          key={i}
          x={238 + i * 12}
          y={130 - h}
          width="7"
          height={h}
          rx="2"
          fill={i === 3 ? C.accent : C.muted}
        />
      ))}
      {/* table rows */}
      <rect x="68" y="146" width="234" height="36" rx="6" fill={C.panel} />
      {[154, 166].map((y) => (
        <g key={y}>
          <rect x="76" y={y} width="60" height="5" rx="2.5" fill={C.line} />
          <rect x="150" y={y} width="90" height="5" rx="2.5" fill={C.line} />
          <rect x="256" y={y} width="36" height="5" rx="2.5" fill={C.muted} />
        </g>
      ))}
    </Frame>
  )
}

function SellThru() {
  const actual = [40, 52, 46, 60, 55, 68, 62]
  const predicted = [70, 74, 72, 80]
  return (
    <Frame>
      {/* uploaded CSV chip */}
      <rect x="22" y="22" width="64" height="20" rx="5" fill={C.panel} stroke={C.line} />
      <rect x="30" y="29" width="8" height="8" rx="2" fill={C.accent} />
      <rect x="44" y="30" width="34" height="5" rx="2.5" fill={C.muted} />
      {/* legend */}
      <rect x="214" y="28" width="10" height="5" rx="2" fill={C.muted} />
      <rect x="230" y="28" width="24" height="5" rx="2.5" fill={C.line} />
      <rect x="262" y="28" width="10" height="5" rx="2" fill={C.accent} opacity="0.55" />
      <rect x="278" y="28" width="22" height="5" rx="2.5" fill={C.line} />
      {/* grid */}
      {[70, 100, 130, 160].map((y) => (
        <line key={y} x1="22" x2="298" y1={y} y2={y} stroke={C.line} />
      ))}
      {/* actual vs forecast bars */}
      {actual.map((h, i) => (
        <rect
          key={`a${i}`}
          x={30 + i * 24}
          y={170 - h * 1.4}
          width="14"
          height={h * 1.4}
          rx="3"
          fill={C.muted}
        />
      ))}
      <line x1="196" x2="196" y1="56" y2="172" stroke={C.accent} strokeDasharray="3 4" opacity="0.6" />
      {predicted.map((h, i) => (
        <rect
          key={`p${i}`}
          x={204 + i * 24}
          y={170 - h * 1.4}
          width="14"
          height={h * 1.4}
          rx="3"
          fill={C.accent}
          opacity="0.55"
        />
      ))}
      {/* trend line */}
      <path
        d={path([
          [37, 108],
          [61, 96],
          [85, 102],
          [109, 86],
          [133, 90],
          [157, 76],
          [181, 82],
          [211, 70],
          [235, 66],
          [259, 68],
          [283, 58],
        ])}
        fill="none"
        stroke={C.accent}
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {/* anomaly markers */}
      {[
        [109, 86],
        [181, 82],
      ].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="7" fill="none" stroke={C.accent} strokeWidth="1.5" opacity="0.6" />
          <circle cx={x} cy={y} r="3" fill={C.surface} stroke={C.accent} strokeWidth="2" />
        </g>
      ))}
    </Frame>
  )
}

function BudgetWise() {
  // Donut segments as fractions of the circumference.
  const segments = [0.34, 0.24, 0.18, 0.14, 0.1]
  const r = 34
  const circ = 2 * Math.PI * r
  let offset = 0
  return (
    <Frame>
      <rect x="18" y="18" width="110" height="112" rx="6" fill={C.panel} />
      <g transform="rotate(-90 73 74)">
        {segments.map((f, i) => {
          const dash = f * circ
          const el = (
            <circle
              key={i}
              cx="73"
              cy="74"
              r={r}
              fill="none"
              stroke={C.accent}
              strokeOpacity={1 - i * 0.18}
              strokeWidth="14"
              strokeDasharray={`${dash - 2} ${circ - dash + 2}`}
              strokeDashoffset={-offset}
            />
          )
          offset += dash
          return el
        })}
      </g>
      {/* category bars */}
      <rect x="136" y="18" width="166" height="112" rx="6" fill={C.panel} />
      {[96, 78, 64, 48, 34].map((w, i) => (
        <g key={i}>
          <rect x="146" y={30 + i * 19} width="30" height="5" rx="2.5" fill={C.line} />
          <rect x="184" y={29 + i * 19} width={w} height="8" rx="3" fill={C.accent} opacity={1 - i * 0.15} />
        </g>
      ))}
      {/* heat-map matrix */}
      <rect x="18" y="138" width="284" height="44" rx="6" fill={C.panel} />
      {Array.from({ length: 24 }, (_, i) => {
        const col = i % 12
        const row = Math.floor(i / 12)
        const o = [0.15, 0.4, 0.7, 0.25, 0.9, 0.5, 0.2, 0.6, 0.35, 0.8, 0.3, 0.55][(col + row * 5) % 12]
        return (
          <rect
            key={i}
            x={26 + col * 23}
            y={145 + row * 17}
            width="19"
            height="13"
            rx="3"
            fill={C.accent}
            opacity={o}
          />
        )
      })}
    </Frame>
  )
}

const COVERS = { marketlens: MarketLens, sellthru: SellThru, budgetwise: BudgetWise }

/** Renders the cover for `variant`, labelled with `alt` for assistive tech. */
export default function ProjectCover({ variant, alt, className = '' }) {
  const Cover = COVERS[variant]
  if (!Cover) return null
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label={alt} className={`block h-full w-full ${className}`}>
      <Cover />
    </svg>
  )
}
