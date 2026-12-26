import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const INSTALL = 'pip install pyvalidex';

export default function Projects() {
  const { projects, achievements } = portfolioData;
  const [copied, setCopied] = useState(false);
  const pkg = achievements[0];

  const copyInstall = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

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
          <div className="package-actions">
            <button type="button" className="install mono" onClick={copyInstall} aria-label={`Copy: ${INSTALL}`}>
              {INSTALL}
              {copied ? <Check size={16} /> : <Copy size={16} />}
            </button>
            <a href={pkg.url} target="_blank" rel="noopener noreferrer" className="text-link">
              View on PyPI <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
