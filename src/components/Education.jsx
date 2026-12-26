import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Education() {
  const { education, languages } = portfolioData;

  return (
    <section className="section" id="education">
      <div className="section-head">
        <h2>Education</h2>
      </div>
      <dl className="edu">
        {education.map((edu) => (
          <div key={edu.degree}>
            <dt>{edu.degree}</dt>
            <dd>{edu.institution}</dd>
            <dd>{edu.period}</dd>
          </div>
        ))}
        <div>
          <dt>Languages</dt>
          <dd>{languages.join(', ')}</dd>
        </div>
      </dl>
    </section>
  );
}
