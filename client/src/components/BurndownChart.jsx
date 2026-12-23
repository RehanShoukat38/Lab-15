export default function BurndownChart({ bugs }) {
  const total = bugs.length;
  const remaining = bugs.filter((b) => b.status !== 'resolved').length;
  const resolved = total - remaining;

  const width = 420;
  const height = 140;
  const pad = 28;
  const maxVal = Math.max(total, 1);

  const yIdealStart = pad;
  const yIdealEnd = height - pad;
  const yCurrent = pad + ((maxVal - remaining) / maxVal) * (height - pad * 2);

  return (
    <div className="card" style={{ marginBottom: '1.25rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
        <strong style={{ fontSize: '0.92rem' }}>Sprint Burndown</strong>
        <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
          {resolved} of {total} bugs resolved ({remaining} remaining)
        </span>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', maxWidth: '480px', height: 'auto', display: 'block' }}>
        <line x1={pad} y1={pad} x2={pad} y2={height - pad} stroke="#cbd5e1" strokeWidth="1.5" />
        <line x1={pad} y1={height - pad} x2={width - pad} y2={height - pad} stroke="#cbd5e1" strokeWidth="1.5" />
        <line
          x1={pad}
          y1={yIdealStart}
          x2={width - pad}
          y2={yIdealEnd}
          stroke="#94a3b8"
          strokeDasharray="5 4"
          strokeWidth="2"
        />
        <polyline
          fill="none"
          stroke="#4f46e5"
          strokeWidth="2.5"
          points={`${pad},${yIdealStart} ${width / 2},${(yIdealStart + yCurrent) / 2} ${width - pad},${yCurrent}`}
        />
        <circle cx={width - pad} cy={yCurrent} r="4" fill="#4f46e5" />
        <text x={pad + 4} y={pad + 10} fontSize="10" fill="#64748b">
          Ideal
        </text>
        <text x={width - pad - 48} y={yCurrent - 8} fontSize="10" fill="#4f46e5" fontWeight="600">
          Actual ({remaining})
        </text>
      </svg>
    </div>
  );
}
