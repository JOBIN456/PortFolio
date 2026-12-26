import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="section-head">
        <h2>Work experience</h2>
      </div>

      <ol className="jobs">
        {portfolioData.experience.map((exp) => (
          <li className="job" key={exp.company}>
            <div className="job-side">
              <h3>{exp.company}</h3>
              <p className="job-role">{exp.role}</p>
              <p className="job-when">{exp.duration}</p>
              <p className="job-when">{exp.location}</p>
            </div>
            <div className="job-main">
              <p className="job-summary">{exp.description}</p>
              <ul className="job-points">
                {exp.achievements.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
              <ul className="tags">
                {exp.techStack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
