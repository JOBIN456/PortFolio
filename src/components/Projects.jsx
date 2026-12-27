import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  const { projects, achievements } = portfolioData;
  const pkg = achievements[0];

  return (
    <section className="section" id="projects">
      <div className="section-head">
        <h2>Projects</h2>
        <p>Each one drawn as the pipeline it runs.</p>
      </div>

      <div className="projects">
        {projects.map((p) => (
          <article className="project" key={p.title}>
            <ol className="flow" aria-label="Pipeline">
              {p.flow.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <ul className="tags">
              {p.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      {pkg && (
        <div className="package" id="open-source">
          <div>
            <h3>{pkg.title}</h3>
            <p>{pkg.description}</p>
          </div>
          <a href={pkg.url} target="_blank" rel="noopener noreferrer" className="text-link">
            View on PyPI <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      )}
    </section>
  );
}
