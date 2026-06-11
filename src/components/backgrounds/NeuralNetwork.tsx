const NODES: ReadonlyArray<readonly [number, number]> = [
  [120, 160], [320, 90], [520, 200], [760, 120], [980, 220],
  [1200, 140], [1340, 320], [200, 420], [450, 520], [700, 460],
  [950, 540], [1180, 480], [80, 640], [380, 700], [640, 660],
  [900, 720], [1150, 680], [1320, 600],
]

const EDGES: ReadonlyArray<readonly [number, number]> = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6],
  [0, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 6],
  [2, 8], [3, 9], [4, 10], [7, 12], [12, 13], [13, 14],
  [14, 15], [15, 16], [16, 17], [8, 13], [9, 14], [10, 15], [11, 16],
]

const PULSE_EDGES = [1, 4, 7, 9, 13, 16, 19, 22] as const

export function NeuralNetwork() {
  return (
    <div
      className="absolute inset-0 pointer-events-none opacity-60"
      style={{
        maskImage: 'radial-gradient(ellipse at center, black 25%, transparent 75%)',
        WebkitMaskImage: 'radial-gradient(ellipse at center, black 25%, transparent 75%)',
      }}
    >
      <svg
        className="w-full h-full"
        viewBox="0 0 1440 800"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="edge-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.25" />
          </linearGradient>
        </defs>

        {EDGES.map(([a, b], i) => (
          <line
            key={`edge-${i}`}
            x1={NODES[a][0]}
            y1={NODES[a][1]}
            x2={NODES[b][0]}
            y2={NODES[b][1]}
            stroke="url(#edge-gradient)"
            strokeWidth="1"
          />
        ))}

        {NODES.map(([x, y], i) => (
          <circle
            key={`node-${i}`}
            cx={x}
            cy={y}
            r={i % 3 === 0 ? 4 : 2.5}
            fill={i % 2 === 0 ? '#00d4ff' : '#7c3aed'}
            opacity="0.5"
            style={{ animation: `pulse-glow ${3 + (i % 4)}s ease-in-out ${i * 0.3}s infinite` }}
          />
        ))}

        {PULSE_EDGES.map((edgeIndex, i) => {
          const [a, b] = EDGES[edgeIndex]
          return (
            <circle key={`pulse-${i}`} r="3" fill={i % 2 === 0 ? '#00d4ff' : '#a78bfa'}>
              <animateMotion
                dur={`${3.5 + i * 0.7}s`}
                begin={`${i * 0.9}s`}
                repeatCount="indefinite"
                path={`M ${NODES[a][0]} ${NODES[a][1]} L ${NODES[b][0]} ${NODES[b][1]}`}
              />
              <animate
                attributeName="opacity"
                values="0;1;1;0"
                dur={`${3.5 + i * 0.7}s`}
                begin={`${i * 0.9}s`}
                repeatCount="indefinite"
              />
            </circle>
          )
        })}
      </svg>
    </div>
  )
}
