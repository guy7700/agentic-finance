/**
 * The home hero's backdrop on wide screens (Tal, 20 Dec 2026: the first screen should read as agentic
 * finance at once): AI agents, drawn as the robot head of our mark, linked to the institutions and
 * markets they deal with, with value flowing along the links.
 *
 * Plain SVG and CSS, no script. The motion (flows along the links, a slow pulse on two agents) runs
 * only without a reduced-motion setting; otherwise the same picture stands still, with the flows
 * frozen part-way along their links, so the static frame looks composed rather than empty.
 */

type Node = { x: number; y: number; kind: 'agent' | 'hub' | 'dot'; r?: number; faint?: boolean; pulse?: boolean };

// Laid out on a 1440 × 760 canvas. The text column sits on the left (it is faded out there); the
// densest part runs between the text and the next-event card, and behind the card on the right.
const NODES: Node[] = [
  { x: 840, y: 190, kind: 'agent', pulse: true }, // 0
  { x: 965, y: 268, kind: 'hub', r: 5 }, // 1
  { x: 905, y: 420, kind: 'agent' }, // 2
  { x: 1030, y: 505, kind: 'hub', r: 6 }, // 3
  { x: 790, y: 560, kind: 'dot', r: 3 }, // 4
  { x: 985, y: 650, kind: 'agent', pulse: true }, // 5
  { x: 1110, y: 112, kind: 'dot', r: 3 }, // 6
  { x: 1255, y: 690, kind: 'agent' }, // 7
  { x: 1415, y: 455, kind: 'hub', r: 5 }, // 8
  { x: 1330, y: 96, kind: 'agent' }, // 9
  { x: 700, y: 320, kind: 'dot', r: 2.5, faint: true }, // 10
  { x: 640, y: 660, kind: 'dot', r: 3, faint: true }, // 11
  { x: 1190, y: 580, kind: 'dot', r: 4 }, // 12
  { x: 1240, y: 300, kind: 'hub', r: 4 }, // 13
  { x: 560, y: 470, kind: 'dot', r: 2, faint: true }, // 14
];

// Links between nodes; `flow` sets a moving segment on it: [seconds per pass, start offset 0-100].
const LINKS: { a: number; b: number; bend?: number; flow?: [number, number] }[] = [
  { a: 0, b: 1, bend: -0.18, flow: [4.6, 30] },
  { a: 1, b: 2, bend: 0.16 },
  { a: 2, b: 3, bend: -0.14, flow: [5.4, 70] },
  { a: 3, b: 5, bend: 0.2 },
  { a: 2, b: 4, bend: 0.18, flow: [6.2, 15] },
  { a: 4, b: 11, bend: -0.12 },
  { a: 5, b: 7, bend: -0.16, flow: [7, 55] },
  { a: 3, b: 12, bend: 0.12 },
  { a: 12, b: 8, bend: -0.18, flow: [6.6, 85] },
  { a: 1, b: 6, bend: 0.14 },
  { a: 6, b: 9, bend: -0.1, flow: [8, 40] },
  { a: 9, b: 13, bend: 0.14 },
  { a: 13, b: 8, bend: 0.16, flow: [5.8, 10] },
  { a: 1, b: 13, bend: -0.08, flow: [7.4, 62] },
  { a: 0, b: 10, bend: 0.16 },
  { a: 10, b: 2, bend: -0.2 },
  { a: 12, b: 7, bend: 0.14 },
  { a: 1, b: 3, bend: 0.3 },
  { a: 4, b: 14, bend: 0.2 },
];

function curve(a: Node, b: Node, bend = 0) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  // Control point off the midpoint, perpendicular to the link.
  const cx = mx - (b.y - a.y) * bend;
  const cy = my + (b.x - a.x) * bend;
  return `M${a.x} ${a.y}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x} ${b.y}`;
}

/** The robot head of the Agentic Finance mark, small, centred on (0, 0). */
function AgentHead() {
  return (
    <>
      <rect x={-1} y={-17} width={2} height={6} />
      <circle cx={0} cy={-18} r={2.4} />
      <rect x={-13} y={-11} width={26} height={20} rx={1.5} />
      <rect x={-16} y={-5} width={3} height={9} />
      <rect x={13} y={-5} width={3} height={9} />
      <circle cx={-5} cy={-1} r={3.1} className="fill-ink-deep" />
      <circle cx={5} cy={-1} r={3.1} className="fill-ink-deep" />
    </>
  );
}

export function AgentNetwork({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" className={className}>
      <defs>
        {/* Fades the network out under the headline on the left. */}
        <linearGradient id="af-net-fade" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0.3" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff" stopOpacity="1" />
        </linearGradient>
        <mask id="af-net-mask">
          <rect width="1440" height="760" fill="url(#af-net-fade)" />
        </mask>
        <radialGradient id="af-net-halo">
          <stop offset="0" stopColor="#e6cf9c" stopOpacity="0.32" />
          <stop offset="1" stopColor="#e6cf9c" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g mask="url(#af-net-mask)">
        {/* A faint ledger grid: the market the agents work in. */}
        <g stroke="rgb(230 207 156 / 0.05)" strokeWidth={1}>
          {Array.from({ length: 13 }, (_, i) => (
            <line key={`v${i}`} x1={480 + i * 80} y1={0} x2={480 + i * 80} y2={760} />
          ))}
          {Array.from({ length: 10 }, (_, i) => (
            <line key={`h${i}`} x1={0} y1={40 + i * 80} x2={1440} y2={40 + i * 80} />
          ))}
        </g>

        <g fill="none" strokeLinecap="round">
          {LINKS.map((l, i) => (
            <path key={`l${i}`} d={curve(NODES[l.a], NODES[l.b], l.bend)} stroke="rgb(209 182 121 / 0.26)" strokeWidth={1.2} />
          ))}
          {LINKS.filter((l) => l.flow).map((l, i) => (
            <path
              key={`f${i}`}
              d={curve(NODES[l.a], NODES[l.b], l.bend)}
              pathLength={100}
              className="af-flow"
              stroke="#e6cf9c"
              strokeWidth={2.4}
              strokeDasharray="7 93"
              style={{ strokeDashoffset: l.flow![1], animationDuration: `${l.flow![0]}s`, animationDelay: `${-(l.flow![1] / 100) * l.flow![0]}s` }}
            />
          ))}
        </g>

        {NODES.map((n, i) =>
          n.kind === 'agent' ? (
            <g key={`n${i}`} transform={`translate(${n.x} ${n.y})`}>
              <circle r={44} fill="url(#af-net-halo)" className={n.pulse ? 'af-agent-halo' : undefined} />
              <circle r={21} className="fill-ink-deep" stroke="rgb(209 182 121 / 0.55)" strokeWidth={1.2} />
              <g className="fill-gold" transform="translate(0 1.5) scale(0.82)">
                <AgentHead />
              </g>
            </g>
          ) : (
            <g key={`n${i}`} opacity={n.faint ? 0.5 : 1}>
              {n.kind === 'hub' ? <circle cx={n.x} cy={n.y} r={(n.r ?? 4) * 2.6} fill="none" stroke="rgb(209 182 121 / 0.35)" strokeWidth={1} /> : null}
              <circle cx={n.x} cy={n.y} r={n.r ?? 3} className="fill-gold-bright" />
            </g>
          ),
        )}
      </g>
    </svg>
  );
}
