import { portfolioData } from './portfolioData';

const GROUPS = {
  'Generative AI & Agentic Systems': 'ai',
  'Full Stack & Web Engineering': 'engineering',
  'AI Backend & Microservices': 'engineering',
  'Computer Vision & Deep Learning': 'ai',
  'Machine Learning & Data Science': 'ai',
  'Vector Stores & Databases': 'infra',
  'MLOps, Tools & Platforms': 'infra',
  'Cloud Platforms (Foundational)': 'infra',
  'Programming Languages': 'engineering',
};

export const domains = portfolioData.skills.map((s) => ({
  ...s,
  group: GROUPS[s.category] || 'engineering',
}));
