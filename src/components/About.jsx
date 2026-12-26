import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { personal } = portfolioData;

  return (
    <section className="section about" id="about">
      <h2>About</h2>
      <div>
        <p className="about-text">{personal.aboutText}</p>
        <ul className="pillars">
          {personal.corePillars.map((pillar) => (
            <li key={pillar}>{pillar}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
