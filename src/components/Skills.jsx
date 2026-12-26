import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import SkillGraph from './SkillGraph';
import { portfolioData } from '../data/portfolioData';

const DOMAINS = {
  'Generative AI & Agentic Systems': { short: 'GenAI', group: 'ai' },
  'Full Stack & Web Engineering': { short: 'Web', group: 'engineering' },
  'AI Backend & Microservices': { short: 'Backend', group: 'engineering' },
  'Computer Vision & Deep Learning': { short: 'Vision', group: 'ai' },
  'Machine Learning & Data Science': { short: 'ML', group: 'ai' },
  'Vector Stores & Databases': { short: 'Data', group: 'infra' },
  'MLOps, Tools & Platforms': { short: 'MLOps', group: 'infra' },
  'Cloud Platforms (Foundational)': { short: 'Cloud', group: 'infra' },
  'Programming Languages': { short: 'Languages', group: 'engineering' },
};

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI & ML' },
  { id: 'engineering', label: 'Full stack & backend' },
  { id: 'infra', label: 'Data & cloud' },
];

const domains = portfolioData.skills.map((s) => ({
  ...s,
  ...(DOMAINS[s.category] || { short: s.category.split(' ')[0], group: 'engineering' }),
}));

export default function Skills() {
  const [group, setGroup] = useState('all');
  const [query, setQuery] = useState('');
  const [hovered, setHovered] = useState(null);

  const q = query.trim().toLowerCase();
  const isMatch = (name) => q !== '' && name.toLowerCase().includes(q);
  const isVisible = (d) =>
    (group === 'all' || d.group === group) &&
    (q === '' || d.category.toLowerCase().includes(q) || d.items.some(isMatch));
  const isLit = (d) => (hovered ? d.category === hovered : isVisible(d));

  const visible = domains.filter(isVisible);

  const reset = () => {
    setQuery('');
    setGroup('all');
  };

  return (
    <section className="section" id="skills">
      <div className="section-head">
        <h2>Skills</h2>
        <p>Nine connected areas, from model work to the services that ship it.</p>
      </div>

      <div className="skills-controls">
        <div className="filters">
          {FILTERS.map((f) => (
            <button key={f.id} type="button" aria-pressed={group === f.id} onClick={() => setGroup(f.id)}>
              {f.label}
            </button>
          ))}
        </div>
        <div className="skills-search">
          <Search size={16} aria-hidden="true" />
          <input
            type="text"
            placeholder="Find a tool, e.g. LangGraph"
            aria-label="Find a tool"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} aria-label="Clear search">
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="skills-layout">
        <div className="graph-wrap">
          <SkillGraph domains={domains} isLit={isLit} isMatch={isMatch} onHover={setHovered} />
        </div>

        <div className="skill-rows">
          {visible.map((d) => (
            <div
              key={d.category}
              className={hovered === d.category ? 'skill-row active' : 'skill-row'}
              onMouseEnter={() => setHovered(d.category)}
              onMouseLeave={() => setHovered(null)}
            >
              <h3>{d.category}</h3>
              <ul className="tags">
                {d.items.map((item) => (
                  <li key={item} className={isMatch(item) ? 'match' : undefined}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
          {visible.length === 0 && (
            <div className="skills-empty">
              <p>No tools match these filters.</p>
              <button type="button" className="btn" onClick={reset}>Clear filters</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
