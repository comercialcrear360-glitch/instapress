import './PrintingMachine.css'

// ── Paleta ────────────────────────────────────────────────
const W  = 'rgba(255,255,255,0.72)'   // trazo principal
const WS = 'rgba(255,255,255,0.36)'   // trazo secundario
const WD = 'rgba(255,255,255,0.15)'   // trazo tenue
const A  = '#ff8c00'                   // acento naranja
const AD = 'rgba(255,140,0,0.45)'     // naranja tenue

// ── Geometría base ────────────────────────────────────────
const CX = 440   // centro X de los cilindros principales
const R  = 65    // radio cilindro principal
const PY = 215   // cilindro plate
const BY = 345   // cilindro blanket (PY + 2R = 215+130)
const IY = 475   // cilindro impression (BY + 2R = 345+130)
const IR = 17    // radio rodillos de tinta

// Cadena de rodillos de tinta
const INK = [
  [440, 133],   // rodillo formador (toca plate por arriba: 215-65-17=133 ✓)
  [408, 110],
  [370,  96],
  [330, 100],
  [292, 116],
  [260, 140],   // ductor (cerca de fuente)
]

const S6 = [0, 60, 120, 180, 240, 300]    // 6 radios
const S8 = [0, 45, 90, 135, 180, 225, 270, 315]  // 8 radios

// Genera radios de un círculo como líneas SVG
function Spokes({ cx, cy, r, angles, sw = 1.5, color = WS }) {
  return angles.map(a => {
    const rad = (a * Math.PI) / 180
    return (
      <line
        key={a}
        x1={cx + Math.cos(rad) * r * 0.26}
        y1={cy + Math.sin(rad) * r * 0.26}
        x2={cx + Math.cos(rad) * r * 0.80}
        y2={cy + Math.sin(rad) * r * 0.80}
        stroke={color}
        strokeWidth={sw}
      />
    )
  })
}

// Animación de rotación SVG nativa (sin problemas de transform-origin)
function Rot({ cx, cy, to, dur }) {
  return (
    <animateTransform
      attributeName="transform"
      type="rotate"
      from={`0 ${cx} ${cy}`}
      to={`${to} ${cx} ${cy}`}
      dur={dur}
      repeatCount="indefinite"
    />
  )
}

// ── Cilindro principal reutilizable ───────────────────────
function MainCylinder({ cy, dir = 1, type = 'default' }) {
  const toAngle = dir * 360
  return (
    <g>
      {/* Eje izquierdo */}
      <line x1="254" y1={cy} x2={CX - R} y2={cy} stroke={WS} strokeWidth="2.5" />
      <rect x="228" y={cy - 13} width="28" height="26" rx="3"
        fill="rgba(255,255,255,0.05)" stroke={WS} strokeWidth="1.5" />
      {/* Eje derecho */}
      <line x1={CX + R} y1={cy} x2="648" y2={cy} stroke={WS} strokeWidth="2.5" />
      <rect x="648" y={cy - 13} width="28" height="26" rx="3"
        fill="rgba(255,255,255,0.05)" stroke={WS} strokeWidth="1.5" />
      {/* Cuerpo cilindro */}
      <circle cx={CX} cy={cy} r={R}
        fill="rgba(255,255,255,0.03)" stroke={W} strokeWidth="2" />
      {/* Anillo interior de detalle */}
      <circle cx={CX} cy={cy} r={R * 0.82}
        fill="none" stroke={WD} strokeWidth="1" />
      {/* Textura específica por tipo */}
      {type === 'blanket' && (
        <circle cx={CX} cy={cy} r={R - 2}
          fill="none" stroke={WS} strokeWidth="3" strokeDasharray="2.5 4.5" />
      )}
      {type === 'plate' && (
        <circle cx={CX} cy={cy} r={R - 4}
          fill="none" stroke={AD} strokeWidth="1.5" strokeDasharray="9 5" />
      )}
      {/* Grupo rotante */}
      <g>
        <Spokes cx={CX} cy={cy} r={R} angles={S6} />
        <circle cx={CX} cy={cy} r={R * 0.22}
          fill="rgba(255,255,255,0.07)" stroke={W} strokeWidth="1.5" />
        <circle cx={CX} cy={cy} r={R * 0.09} fill={WS} stroke="none" />
        {/* Marca de balance (demuestra rotación) */}
        <circle cx={CX + R * 0.55} cy={cy} r="5.5"
          fill={A} stroke="none" filter="url(#pm-glow)" />
        <Rot cx={CX} cy={cy} to={toAngle} dur="5s" />
      </g>
    </g>
  )
}

// ── Engranaje pequeño ─────────────────────────────────────
function SmallGear({ cx, cy, dir = 1 }) {
  const gr = 32
  return (
    <g>
      {/* Dientes (simulados con trazo punteado) */}
      <circle cx={cx} cy={cy} r={gr + 8}
        fill="none" stroke={WS} strokeWidth="3" strokeDasharray="7 3.5" />
      <circle cx={cx} cy={cy} r={gr}
        fill="rgba(255,255,255,0.04)" stroke={W} strokeWidth="1.5" />
      <g>
        <Spokes cx={cx} cy={cy} r={gr} angles={S8} />
        <circle cx={cx} cy={cy} r={gr * 0.22}
          fill="rgba(255,255,255,0.08)" stroke={W} strokeWidth="1.5" />
        <circle cx={cx + gr * 0.5} cy={cy} r="3.5" fill={A} stroke="none" />
        <Rot cx={cx} cy={cy} to={dir * 360} dur="2.21s" />
      </g>
    </g>
  )
}

export default function PrintingMachine() {
  return (
    <div className="pm-wrap">
      <svg
        viewBox="0 0 900 600"
        xmlns="http://www.w3.org/2000/svg"
        className="pm-svg"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Resplandor naranja */}
          <filter id="pm-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.5" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          {/* Desvanecimiento lateral izquierdo para legibilidad del texto */}
          <linearGradient id="pm-fade" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#05050f" stopOpacity="1" />
            <stop offset="32%"  stopColor="#05050f" stopOpacity="1" />
            <stop offset="62%"  stopColor="#05050f" stopOpacity="0" />
            <stop offset="100%" stopColor="#05050f" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* ══════════════════════════════════════════════ */}
        {/*              CHASIS / MARCO                   */}
        {/* ══════════════════════════════════════════════ */}
        {/* Columna izquierda */}
        <rect x="218" y="84" width="36" height="468" rx="2"
          fill="rgba(255,255,255,0.04)" stroke={W} strokeWidth="1.8" />
        {/* Columna derecha */}
        <rect x="648" y="84" width="36" height="468" rx="2"
          fill="rgba(255,255,255,0.04)" stroke={W} strokeWidth="1.8" />
        {/* Viga superior */}
        <rect x="202" y="74" width="498" height="22" rx="2"
          fill="rgba(255,255,255,0.05)" stroke={W} strokeWidth="1.8" />
        {/* Base */}
        <rect x="178" y="548" width="546" height="26" rx="2"
          fill="rgba(255,255,255,0.05)" stroke={W} strokeWidth="1.8" />
        {/* Patas */}
        <rect x="188" y="574" width="115" height="18" rx="3"
          fill="rgba(255,255,255,0.04)" stroke={WS} strokeWidth="1.5" />
        <rect x="598" y="574" width="115" height="18" rx="3"
          fill="rgba(255,255,255,0.04)" stroke={WS} strokeWidth="1.5" />
        {/* Tirantes internos (punteados) */}
        <line x1="270" y1="96" x2="270" y2="548" stroke={WD} strokeWidth="1" strokeDasharray="4 4" />
        <line x1="632" y1="96" x2="632" y2="548" stroke={WD} strokeWidth="1" strokeDasharray="4 4" />
        {/* Refuerzos laterales horizontales */}
        {[280, 410].map(ry => (
          <g key={ry}>
            <line x1="218" y1={ry} x2="255" y2={ry} stroke={WS} strokeWidth="1.5" />
            <line x1="648" y1={ry} x2="684" y2={ry} stroke={WS} strokeWidth="1.5" />
          </g>
        ))}

        {/* ══ Volantes de ajuste de presión (pared izquierda) ══ */}
        {[280, 410].map(wy => (
          <g key={wy}>
            <circle cx={218} cy={wy} r={12}
              fill="rgba(255,255,255,0.05)" stroke={WS} strokeWidth="1.5" />
            <line x1={207} y1={wy} x2={229} y2={wy} stroke={WS} strokeWidth="1" />
            <line x1={218} y1={wy - 11} x2={218} y2={wy + 11} stroke={WS} strokeWidth="1" />
            <circle cx={218} cy={wy} r={3} fill={WS} stroke="none" />
          </g>
        ))}

        {/* ══════════════════════════════════════════════ */}
        {/*          FUENTE DE TINTA (INK FOUNTAIN)        */}
        {/* ══════════════════════════════════════════════ */}
        {/* Artesa/tolva (cuña) */}
        <path d="M 228,38 L 228,82 L 294,82 L 294,54 Z"
          fill="rgba(255,255,255,0.05)" stroke={W} strokeWidth="1.8" />
        {/* Nivel de tinta */}
        {[76, 68, 60].map((y, i) => (
          <line key={y} x1="232" y1={y} x2="290" y2={y}
            stroke={AD} strokeWidth={2 - i * 0.4} opacity={1 - i * 0.28} />
        ))}
        {/* Tornillos de zona (keys) */}
        {[243, 256, 269, 282].map(x => (
          <circle key={x} cx={x} cy={42} r={3.5}
            fill="none" stroke={WS} strokeWidth="1" />
        ))}
        <text x="261" y="30" fontSize="8" fill={WD} fontFamily="monospace" textAnchor="middle">
          INK FOUNTAIN
        </text>
        {/* Roller ductor → artesa */}
        <line x1="262" y1="76" x2={INK[5][0]} y2={INK[5][1]}
          stroke={WD} strokeWidth="1.5" />

        {/* ══════════════════════════════════════════════ */}
        {/*         TREN DE RODILLOS DE TINTA              */}
        {/* ══════════════════════════════════════════════ */}
        {/* Líneas de contacto entre rodillos */}
        {INK.slice(0, -1).map(([cx, cy], i) => (
          <line key={i}
            x1={cx} y1={cy}
            x2={INK[i + 1][0]} y2={INK[i + 1][1]}
            stroke={WD} strokeWidth="1.5" />
        ))}
        {/* Rodillos */}
        {INK.map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r={IR}
              fill="rgba(255,255,255,0.04)" stroke={W} strokeWidth="1.5" />
            <circle cx={cx} cy={cy} r={IR * 0.52}
              fill="none" stroke={WD} strokeWidth="1" />
            {/* Grupo rotante */}
            <g>
              <line x1={cx - IR * 0.66} y1={cy} x2={cx + IR * 0.66} y2={cy}
                stroke={WS} strokeWidth="1.5" />
              <line x1={cx} y1={cy - IR * 0.66} x2={cx} y2={cy + IR * 0.66}
                stroke={WS} strokeWidth="1.5" />
              <circle cx={cx + IR * 0.48} cy={cy} r="2.5" fill={A} stroke="none" />
              <Rot cx={cx} cy={cy} to={i % 2 === 0 ? 360 : -360} dur="1.25s" />
            </g>
          </g>
        ))}

        {/* ══════════════════════════════════════════════ */}
        {/*   CILINDROS PRINCIPALES (plate, blanket, imp)  */}
        {/* ══════════════════════════════════════════════ */}
        {/* Etiquetas */}
        <text x={CX} y={PY - R - 10} fontSize="8.5" fill={WD}
          fontFamily="monospace" textAnchor="middle">PLATE CYLINDER</text>
        <text x={CX} y={BY - R - 10} fontSize="8.5" fill={WD}
          fontFamily="monospace" textAnchor="middle">BLANKET CYLINDER</text>
        <text x={CX} y={IY + R + 15} fontSize="8.5" fill={WD}
          fontFamily="monospace" textAnchor="middle">IMPRESSION CYLINDER</text>

        <MainCylinder cy={PY} dir={1}  type="plate" />
        <MainCylinder cy={BY} dir={-1} type="blanket" />
        <MainCylinder cy={IY} dir={1}  type="default" />

        {/* ══════════════════════════════════════════════ */}
        {/*         ENGRANAJES DE TRANSMISIÓN (izq)        */}
        {/* ══════════════════════════════════════════════ */}
        <SmallGear cx={295} cy={280} dir={-1} />
        <SmallGear cx={295} cy={410} dir={1}  />

        {/* ══════════════════════════════════════════════ */}
        {/*              VOLANTE (FLYWHEEL)                */}
        {/* ══════════════════════════════════════════════ */}
        {(() => {
          const [fcx, fcy, fr] = [792, 345, 78]
          return (
            <g>
              {/* Eje de transmisión */}
              <line x1="684" y1={fcy} x2={fcx - fr} y2={fcy}
                stroke={W} strokeWidth="4" />
              {/* Corona dentada exterior */}
              <circle cx={fcx} cy={fcy} r={fr + 10}
                fill="none" stroke={WS} strokeWidth="4" strokeDasharray="12 4.5" />
              {/* Llanta */}
              <circle cx={fcx} cy={fcy} r={fr}
                fill="rgba(255,255,255,0.03)" stroke={W} strokeWidth="2" />
              <circle cx={fcx} cy={fcy} r={fr * 0.87}
                fill="none" stroke={WD} strokeWidth="1" />
              {/* Grupo rotante: 8 radios + cubo */}
              <g>
                <Spokes cx={fcx} cy={fcy} r={fr} angles={S8} sw={2.5} color={W} />
                <circle cx={fcx} cy={fcy} r={fr * 0.18}
                  fill="rgba(255,255,255,0.1)" stroke={W} strokeWidth="2" />
                <circle cx={fcx} cy={fcy} r={fr * 0.07} fill={W} stroke="none" />
                <circle cx={fcx + fr * 0.6} cy={fcy} r="7"
                  fill={A} stroke="none" filter="url(#pm-glow)" />
                <Rot cx={fcx} cy={fcy} to={360} dur="9s" />
              </g>
            </g>
          )
        })()}

        {/* ══════════════════════════════════════════════ */}
        {/*         ALIMENTADOR DE PAPEL (derecha)         */}
        {/* ══════════════════════════════════════════════ */}
        <rect x="720" y="455" width="66" height="64" rx="2"
          fill="rgba(255,255,255,0.04)" stroke={WS} strokeWidth="1.5" />
        {[463, 471, 479, 487, 495, 503, 511].map(y => (
          <line key={y} x1="724" y1={y} x2="782" y2={y} stroke={WD} strokeWidth="1" />
        ))}
        <text x="753" y="535" fontSize="8" fill={WD} fontFamily="monospace" textAnchor="middle">
          FEEDER
        </text>

        {/* ══════════════════════════════════════════════ */}
        {/*              RECORRIDO DEL PAPEL               */}
        {/* ══════════════════════════════════════════════ */}
        {/* Papel entra desde alimentador hasta impression */}
        <path d={`M 718,${IY} L ${CX + R + 2},${IY}`}
          fill="none" stroke="rgba(255,255,255,0.38)" strokeWidth="1.5" />
        {/* Curva alrededor del lado derecho del impression */}
        <path d={`M ${CX + R},${IY} Q ${CX + R + 14},${(BY + IY) / 2} ${CX + R},${BY}`}
          fill="none" stroke="rgba(255,255,255,0.38)" strokeWidth="1.5" />
        {/* Sale a la izquierda hacia entrega */}
        <path d={`M ${CX - R},${BY} L 220,${BY}`}
          fill="none" stroke="rgba(255,255,255,0.38)" strokeWidth="1.5" />
        <text x="328" y={BY - 8} fontSize="7.5" fill="rgba(255,255,255,0.24)"
          fontFamily="monospace">PAPER PATH</text>

        {/* ══════════════════════════════════════════════ */}
        {/*           PILA DE ENTREGA (izquierda)          */}
        {/* ══════════════════════════════════════════════ */}
        <rect x="124" y="310" width="72" height="82" rx="2"
          fill="rgba(255,255,255,0.04)" stroke={WS} strokeWidth="1.5" />
        {[318, 326, 334, 342, 350, 358, 366, 374, 382].map(y => (
          <line key={y} x1="128" y1={y} x2="192" y2={y} stroke={WD} strokeWidth="1" />
        ))}
        <text x="160" y="407" fontSize="8" fill={WD} fontFamily="monospace" textAnchor="middle">
          DELIVERY
        </text>

        {/* ══════════════════════════════════════════════ */}
        {/*   DETALLES ADICIONALES: indicadores y etiquetas*/}
        {/* ══════════════════════════════════════════════ */}
        {/* Línea de referencia vertical (eje de cilindros) */}
        <line x1={CX} y1="96" x2={CX} y2="548"
          stroke="rgba(255,140,0,0.08)" strokeWidth="1" strokeDasharray="6 5" />

        {/* Cota horizontal entre cilindros (detalle técnico) */}
        <line x1="560" y1={PY} x2="610" y2={PY} stroke={WD} strokeWidth="1" />
        <line x1="560" y1={BY} x2="610" y2={BY} stroke={WD} strokeWidth="1" />
        <line x1="585" y1={PY} x2="585" y2={BY} stroke={WD} strokeWidth="1" />
        <text x="616" y={(PY + BY) / 2 + 4} fontSize="7" fill={WD} fontFamily="monospace">2R</text>

        {/* ══════════════════════════════════════════════ */}
        {/*    OVERLAY DE DESVANECIMIENTO LATERAL          */}
        {/* ══════════════════════════════════════════════ */}
        <rect x="0" y="0" width="900" height="600"
          fill="url(#pm-fade)" pointerEvents="none" />
      </svg>
    </div>
  )
}
