import React, { useState } from 'react';
import { domains } from '../data/skillDomains';

const WIDTH = 560;
const HEIGHT = 600;
const CX = WIDTH / 2;
const CY = HEIGHT / 2;

function layout() {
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

const { hubs, shared } = layout();

export default function SkillGraph() {
  const [hovered, setHovered] = useState(null);

  return (
    <svg className="graph" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true">
      {shared.map(([a, b]) => (
        <path key={a.name} className="graph-shared" d={`M${a.x} ${a.y} Q${CX} ${CY} ${b.x} ${b.y}`} />
      ))}
      {hubs.map((h, i) => (
        <g
          key={h.category}
          className={!hovered || hovered === h.category ? 'graph-hub lit' : 'graph-hub'}
          style={{ '--i': i }}
          onMouseEnter={() => setHovered(h.category)}
          onMouseLeave={() => setHovered(null)}
        >
          <line className="graph-spoke" pathLength="100" x1={CX} y1={CY} x2={h.x} y2={h.y} />
          <line className="graph-signal" pathLength="100" x1={CX} y1={CY} x2={h.x} y2={h.y} />
          <g className="graph-cluster">
            {h.nodes.map((n) => (
              <g key={n.name} className="graph-node">
                <line x1={h.x} y1={h.y} x2={n.x} y2={n.y} />
                <circle cx={n.x} cy={n.y} r="4" />
                <title>{n.name}</title>
              </g>
            ))}
            <rect x={h.x - 42} y={h.y - 13} width="84" height="26" rx="6" />
            <text x={h.x} y={h.y + 4.5}>{h.short}</text>
          </g>
        </g>
      ))}
      <circle className="graph-core" cx={CX} cy={CY} r="34" />
      <text className="graph-core-text" x={CX} y={CY + 7}>JJ</text>
    </svg>
  );
}
