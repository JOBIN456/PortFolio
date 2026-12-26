import React, { useMemo } from 'react';

const WIDTH = 560;
const HEIGHT = 600;
const CX = WIDTH / 2;
const CY = HEIGHT / 2;

function layout(domains) {
  const hubs = domains.map((d, i) => {
    const angle = (i / domains.length) * Math.PI * 2 - Math.PI / 2;
    const x = CX + Math.cos(angle) * 200;
    const y = CY + Math.sin(angle) * 232;
    const nodes = d.items.map((name, j) => {
      const a = angle + ((j + 0.5) / d.items.length) * Math.PI * 2;
      const reach = j % 2 ? 1 : 0.84;
      return { name, x: x + Math.cos(a) * 62 * reach, y: y + Math.sin(a) * 48 * reach };
    });
    return { ...d, x, y, nodes };
  });

  // Skills listed under two domains get a link between them.
  const seen = new Map();
  const shared = [];
  hubs.forEach((h) =>
    h.nodes.forEach((n) => {
      if (seen.has(n.name)) shared.push([seen.get(n.name), n]);
      else seen.set(n.name, n);
    })
  );
  return { hubs, shared };
}

export default function SkillGraph({ domains, isLit, isMatch, onHover }) {
  const { hubs, shared } = useMemo(() => layout(domains), [domains]);

  return (
    <svg className="graph" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true">
      {shared.map(([a, b]) => (
        <path key={a.name} className="graph-shared" d={`M${a.x} ${a.y} Q${CX} ${CY} ${b.x} ${b.y}`} />
      ))}
      {hubs.map((h) => (
        <g
          key={h.category}
          className={isLit(h) ? 'graph-hub lit' : 'graph-hub'}
          onMouseEnter={() => onHover(h.category)}
          onMouseLeave={() => onHover(null)}
        >
          <line className="graph-spoke" x1={CX} y1={CY} x2={h.x} y2={h.y} />
          {h.nodes.map((n) => (
            <g key={n.name} className={isMatch(n.name) ? 'graph-node match' : 'graph-node'}>
              <line x1={h.x} y1={h.y} x2={n.x} y2={n.y} />
              <circle cx={n.x} cy={n.y} r={isMatch(n.name) ? 7 : 4} />
              <title>{n.name}</title>
            </g>
          ))}
          <rect x={h.x - 42} y={h.y - 13} width="84" height="26" rx="6" />
          <text x={h.x} y={h.y + 4.5}>{h.short}</text>
        </g>
      ))}
      <circle className="graph-core" cx={CX} cy={CY} r="34" />
      <text className="graph-core-text" x={CX} y={CY + 7}>JJ</text>
    </svg>
  );
}
