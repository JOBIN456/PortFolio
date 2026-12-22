import React, { useState, useMemo } from 'react';
import { portfolioData } from '../data/portfolioData';
import {
  Sparkles,
  Layers,
  Server,
  Eye,
  BarChart3,
  Database,
  Workflow,
  Cloud,
  Terminal,
  Search,
  X,
  Check,
  Code2,
} from 'lucide-react';

const DOMAIN_CONFIG = {
  'Generative AI & Agentic Systems': {
    icon: Sparkles,
    accent: '#059669',
    accentBg: 'rgba(5, 150, 105, 0.1)',
    borderColor: 'rgba(5, 150, 105, 0.32)',
    glow: 'rgba(5, 150, 105, 0.18)',
    group: 'ai',
    subtitle: 'LLMs, Multimodal Agents & RAG',
    badge: 'Core Focus',
  },
  'Full Stack & Web Engineering': {
    icon: Layers,
    accent: '#10b981',
    accentBg: 'rgba(16, 185, 129, 0.1)',
    borderColor: 'rgba(16, 185, 129, 0.32)',
    glow: 'rgba(16, 185, 129, 0.18)',
    group: 'engineering',
    subtitle: 'Reactive Interfaces & Web Architecture',
    badge: 'Production Core',
  },
  'AI Backend & Microservices': {
    icon: Server,
    accent: '#047857',
    accentBg: 'rgba(4, 120, 87, 0.1)',
    borderColor: 'rgba(4, 120, 87, 0.32)',
    glow: 'rgba(4, 120, 87, 0.18)',
    group: 'engineering',
    subtitle: 'High-Throughput APIs & Async Services',
    badge: 'Scalable Systems',
  },
  'Computer Vision & Deep Learning': {
    icon: Eye,
    accent: '#16a34a',
    accentBg: 'rgba(22, 163, 74, 0.1)',
    borderColor: 'rgba(22, 163, 74, 0.32)',
    glow: 'rgba(22, 163, 74, 0.18)',
    group: 'ai',
    subtitle: 'YOLO Detection, OCR & Perception',
    badge: 'Deep Perception',
  },
  'Machine Learning & Data Science': {
    icon: BarChart3,
    accent: '#0d9488',
    accentBg: 'rgba(13, 148, 136, 0.1)',
    borderColor: 'rgba(13, 148, 136, 0.32)',
    glow: 'rgba(13, 148, 136, 0.18)',
    group: 'ai',
    subtitle: 'Predictive Modeling & Statistical Flow',
    badge: 'Advanced ML',
  },
  'Vector Stores & Databases': {
    icon: Database,
    accent: '#15803d',
    accentBg: 'rgba(21, 128, 61, 0.1)',
    borderColor: 'rgba(21, 128, 61, 0.32)',
    glow: 'rgba(21, 128, 61, 0.18)',
    group: 'infra',
    subtitle: 'Vector Embeddings & Relational DBs',
    badge: 'Data Layer',
  },
  'MLOps, Tools & Platforms': {
    icon: Workflow,
    accent: '#0f766e',
    accentBg: 'rgba(15, 118, 110, 0.1)',
    borderColor: 'rgba(15, 118, 110, 0.32)',
    glow: 'rgba(15, 118, 110, 0.18)',
    group: 'infra',
    subtitle: 'CI/CD, Docker & Model Lifecycle',
    badge: 'DevOps & Tooling',
  },
  'Cloud Platforms (Foundational)': {
    icon: Cloud,
    accent: '#14b8a6',
    accentBg: 'rgba(20, 184, 166, 0.1)',
    borderColor: 'rgba(20, 184, 166, 0.32)',
    glow: 'rgba(20, 184, 166, 0.18)',
    group: 'infra',
    subtitle: 'Distributed Hosting & Cloud Services',
    badge: 'Cloud Native',
  },
  'Programming Languages': {
    icon: Terminal,
    accent: '#65a30d',
    accentBg: 'rgba(101, 163, 13, 0.1)',
    borderColor: 'rgba(101, 163, 13, 0.32)',
    glow: 'rgba(101, 163, 13, 0.18)',
    group: 'engineering',
    subtitle: 'Multi-Paradigm Programming & Scripts',
    badge: 'Core Syntax',
  },
};

const DEFAULT_CONFIG = {
  icon: Code2,
  accent: '#059669',
  accentBg: 'rgba(5, 150, 105, 0.1)',
  borderColor: 'rgba(5, 150, 105, 0.32)',
  glow: 'rgba(5, 150, 105, 0.18)',
  group: 'engineering',
  subtitle: 'Technical Competency',
  badge: 'Core Stack',
};

export default function About() {
  const { personal, skills } = portfolioData;

  const [activeGroup, setActiveGroup] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const totalSkills = useMemo(
    () => skills.reduce((acc, curr) => acc + curr.items.length, 0),
    [skills]
  );

  const filterTabs = useMemo(() => [
    { id: 'all', label: 'All Domains', count: skills.length },
    {
      id: 'ai',
      label: 'AI & Machine Learning',
      count: skills.filter((s) => DOMAIN_CONFIG[s.category]?.group === 'ai').length,
    },
    {
      id: 'engineering',
      label: 'Full Stack & Backend',
      count: skills.filter((s) => DOMAIN_CONFIG[s.category]?.group === 'engineering').length,
    },
    {
      id: 'infra',
      label: 'Data & Cloud Infra',
      count: skills.filter((s) => DOMAIN_CONFIG[s.category]?.group === 'infra').length,
    },
  ], [skills]);

  // Filter skills based on tab and live search
  const filteredSkills = useMemo(() => {
    return skills.filter((skillGroup) => {
      const config = DOMAIN_CONFIG[skillGroup.category] || DEFAULT_CONFIG;

      // Group filter
      if (activeGroup !== 'all' && config.group !== activeGroup) {
        return false;
      }

      // Search query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesCat = skillGroup.category.toLowerCase().includes(query);
        const matchesSubtitle = config.subtitle?.toLowerCase().includes(query);
        const matchesItem = skillGroup.items.some((item) =>
          item.toLowerCase().includes(query)
        );
        return matchesCat || matchesSubtitle || matchesItem;
      }

      return true;
    });
  }, [skills, activeGroup, searchQuery]);

  return (
    <section className="about-us" id="about">
      <div className="section-header">
        <h2>About & Engineering Profile</h2>
        <p className="subtitle">
          Specialized in bridging advanced Generative AI models with robust, production-grade software architectures
        </p>
      </div>

      {/* Single Unified Container */}
      <div className="about-single-card">
        {/* Top Header Row */}
        <div className="about-card-top">
          <div className="about-title-group">
            <h3>Full Stack AI Engineering Background</h3>
            <span className="about-role-pill">
              <span className="pill-dot"></span>
              {personal.profileRole || personal.badge || 'Full Stack AI Engineer'}
            </span>
          </div>
        </div>

        {/* Bio Paragraph */}
        <p className="about-text">{personal.aboutText}</p>

        {/* Core Pillars Chips */}
        {personal.corePillars && personal.corePillars.length > 0 && (
          <div className="about-pillars-row">
            <span className="pillars-label">Core Pillars:</span>
            <div className="pillars-list">
              {personal.corePillars.map((pillar) => (
                <span className="about-pillar-tag" key={pillar}>
                  ✦ {pillar}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="about-card-divider" />

        {/* Technical Competencies & Domain Expertise Section */}
        <div className="about-skills-section">
          {/* Header */}
          <div className="skills-section-header">
            <div className="skills-header-title-group">
              <h4>Technical Competencies & Domain Expertise</h4>
              <p className="skills-header-desc">
                High-impact toolchains, neural frameworks, microservices & scalable data systems
              </p>
            </div>
            <span className="skills-count-chip">
              {totalSkills} Technologies Across {skills.length} Domains
            </span>
          </div>

          {/* Interactive Controls Bar: Filters & Live Search */}
          <div className="skills-controls-bar">
            <div className="skills-filter-tabs">
              {filterTabs.map((tab) => (
                <button
                  key={tab.id}
                  className={`skills-tab-btn ${activeGroup === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveGroup(tab.id)}
                  type="button"
                >
                  <span>{tab.label}</span>
                  <span className="tab-badge">{tab.count}</span>
                </button>
              ))}
            </div>

            <div className="skills-search-wrapper">
              <Search className="skills-search-icon" size={15} />
              <input
                type="text"
                className="skills-search-input"
                placeholder="Search tech (e.g. LangGraph, YOLO, FastAPI)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  className="skills-search-clear"
                  onClick={() => setSearchQuery('')}
                  title="Clear search"
                  type="button"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          {/* STRICT 3-CARDS PER GRID */}
          <div className="skills-grid-unified">
            {filteredSkills.length > 0 ? (
              filteredSkills.map((skillGroup) => {
                const config = DOMAIN_CONFIG[skillGroup.category] || DEFAULT_CONFIG;
                const IconComponent = config.icon;

                const cardStyle = {
                  '--card-accent': config.accent,
                  '--card-accent-bg': config.accentBg,
                  '--card-border-color': config.borderColor,
                  '--card-glow': config.glow,
                };

                return (
                  <div
                    className="skill-category-card"
                    key={skillGroup.category}
                    style={cardStyle}
                  >
                    {/* Card Header */}
                    <div className="skill-cat-header">
                      <div className="skill-cat-left">
                        <div className="skill-cat-icon-badge">
                          <IconComponent size={20} strokeWidth={2.2} />
                        </div>
                        <div className="skill-cat-info">
                          <h5>{skillGroup.category}</h5>
                          <span className="skill-cat-subtitle">{config.subtitle}</span>
                        </div>
                      </div>
                      <span className="skill-cat-count">
                        {skillGroup.items.length} Techs
                      </span>
                    </div>

                    {/* Skill Tags Cloud */}
                    <div className="skill-tags">
                      {skillGroup.items.map((item) => {
                        const isMatched =
                          searchQuery.trim().length > 0 &&
                          item.toLowerCase().includes(searchQuery.toLowerCase().trim());

                        return (
                          <span
                            className={`skill-tag ${isMatched ? 'matched' : ''}`}
                            key={item}
                          >
                            <span className="skill-tag-dot" />
                            <span className="skill-name">{item}</span>
                          </span>
                        );
                      })}
                    </div>

                    {/* Card Bottom Footer */}
                    <div className="skill-card-footer">
                      <span className="skill-card-badge">
                        <span className="skill-card-badge-dot" />
                        {config.badge}
                      </span>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="skills-empty-state">
                <p>No technologies found matching &ldquo;{searchQuery}&rdquo;</p>
                <button
                  className="skills-reset-btn"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveGroup('all');
                  }}
                  type="button"
                >
                  Reset Search & Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
