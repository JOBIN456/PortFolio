import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const { personal } = portfolioData;
  const line1 = personal.titleLine1 || "I'M A FULL STACK";
  const line2 = personal.titleLine2 || 'AI ENGINEER';
  const totalChars = line1.length + line2.length;

  const [typedCount, setTypedCount] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return totalChars;
    }
    return 0;
  });

  useEffect(() => {
    if (typedCount >= totalChars) return;

    const delay = typedCount < line1.length ? 55 : 70;
    const timer = setTimeout(() => {
      setTypedCount((prev) => prev + 1);
    }, delay);

    return () => clearTimeout(timer);
  }, [typedCount, totalChars, line1.length]);

  const displayedLine1 = line1.slice(0, Math.min(typedCount, line1.length));
  const displayedLine2 =
    typedCount > line1.length ? line2.slice(0, typedCount - line1.length) : '';
  const isTypingLine1 = typedCount < line1.length;

  return (
    <section className="slidermain" id="home">
      <div className="thecarousel">
        <span className="hero-glow-orb orb-1" aria-hidden="true"></span>
        <span className="hero-glow-orb orb-2" aria-hidden="true"></span>
        <Navbar />
        <div className="themainslidercontent">
          <div className="left-content">
            <div>
              <div className="ai-badge-pill hero-anim hero-anim-1">
                <span className="pulse-dot"></span>
                <span>{personal.badge || 'FULL STACK AI ENGINEER'}</span>
              </div>

              <h1 className="title hero-anim hero-anim-2" aria-label={`${line1} ${line2}`}>
                <span>
                  {displayedLine1}
                  {isTypingLine1 && <span className="typing-cursor" aria-hidden="true"></span>}
                </span>
                <br />
                <span className="gradient-text">
                  {displayedLine2}
                  {!isTypingLine1 && <span className="typing-cursor" aria-hidden="true"></span>}
                </span>
              </h1>

              <p className="subtitle hero-anim hero-anim-3">{personal.subtitle}</p>

              <div className="core-pillars hero-anim hero-anim-4">
                {personal.corePillars.map((pillar, idx) => (
                  <span
                    className="pillar-chip"
                    key={pillar}
                    style={{ animationDelay: `${0.35 + idx * 0.08}s` }}
                  >
                    ✦ {pillar}
                  </span>
                ))}
              </div>

              <div className="hero-contact-quick hero-anim hero-anim-5">
                <span className="hero-chip">📍 {personal.location}</span>
                <a href={`mailto:${personal.email}`} className="hero-chip clickable">
                  ✉ {personal.email}
                </a>
                <a
                  href={`tel:${personal.phone.replace(/\s+/g, '')}`}
                  className="hero-chip clickable"
                >
                  📞 {personal.phone}
                </a>
              </div>
            </div>

            <div className="social-links hero-anim hero-anim-6">
              <a
                href={personal.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn Profile"
              >
                <svg viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href={`mailto:${personal.email}`}
                aria-label="Email"
                title={`Email: ${personal.email}`}
              >
                <svg viewBox="0 0 24 24">
                  <path d="M0 3v18h24v-18h-24zm21.518 2l-9.518 7.713-9.518-7.713h19.036zm-19.518 14v-11.817l10 8.104 10-8.104v11.817h-20z" />
                </svg>
              </a>
              <a
                href={personal.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub Profile"
              >
                <svg viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a
                href={personal.socialLinks.pypi}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PyPI Package"
                title="PyPI Package: pyvalidex"
                style={{
                  background: 'linear-gradient(135deg, #17ca80 0%, #00b4d8 100%)',
                  fontWeight: 'bold',
                  fontSize: '0.85rem',
                  color: '#fff',
                }}
              >
                PyPI
              </a>
            </div>
          </div>

          <div className="right-content" aria-hidden="true">
            <div className="ai-core-stage">
              <div className="ai-core-aura"></div>

              <div className="ai-ring ring-1">
                <span className="ai-orbit-node"></span>
              </div>
              <div className="ai-ring ring-2">
                <span className="ai-orbit-node cyan"></span>
              </div>
              <div className="ai-ring ring-3">
                <span className="ai-orbit-node purple"></span>
              </div>

              <div className="ai-cube-wrapper">
                <div className="ai-cube">
                  <div className="ai-cube-face front">AI</div>
                  <div className="ai-cube-face back">ML</div>
                  <div className="ai-cube-face right">RAG</div>
                  <div className="ai-cube-face left">LLM</div>
                  <div className="ai-cube-face top">CV</div>
                  <div className="ai-cube-face bottom">API</div>
                </div>
              </div>

              <div className="ai-float-tag tag-1">
                <span className="ai-tag-dot"></span>
                <span>Neural Agents</span>
              </div>
              <div className="ai-float-tag tag-2">
                <span className="ai-tag-dot cyan"></span>
                <span>Hybrid RAG</span>
              </div>
              <div className="ai-float-tag tag-3">
                <span className="ai-tag-dot"></span>
                <span>Vision AI</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
