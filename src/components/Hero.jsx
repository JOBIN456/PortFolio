import React from 'react';
import { ChevronDown, Github, Linkedin, Mail, MapPin, Package } from 'lucide-react';
import AiOrb from './AiOrb';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const { personal } = portfolioData;
  const { linkedin, github, pypi } = personal.socialLinks;

  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <a href="#contact" className="hero-status">
          <span aria-hidden="true" /> Available for full-time AI roles
        </a>
        <h1>
          {personal.titleLine1} <span>{personal.titleLine2}</span>
        </h1>
        <p className="hero-lead">{personal.subtitle}</p>

        <div className="actions">
          <a href="#projects" className="btn btn-primary">See projects</a>
          <a href="#contact" className="btn">Contact me</a>
        </div>

        <ul className="hero-links">
          <li>
            <MapPin size={16} aria-hidden="true" /> {personal.location}
          </li>
          <li>
            <a href={`mailto:${personal.email}`}><Mail size={16} aria-hidden="true" /> Email</a>
          </li>
          <li>
            <a href={linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin size={16} aria-hidden="true" /> LinkedIn
            </a>
          </li>
          <li>
            <a href={github} target="_blank" rel="noopener noreferrer">
              <Github size={16} aria-hidden="true" /> GitHub
            </a>
          </li>
          <li>
            <a href={pypi} target="_blank" rel="noopener noreferrer">
              <Package size={16} aria-hidden="true" /> PyPI
            </a>
          </li>
        </ul>
      </div>

      <AiOrb />

      <a href="#about" className="scroll-cue">
        Scroll to explore <ChevronDown size={18} aria-hidden="true" />
      </a>
    </section>
  );
}
