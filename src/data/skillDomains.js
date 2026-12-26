import { portfolioData } from './portfolioData';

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

export const domains = portfolioData.skills.map((s) => ({
  ...s,
  ...(DOMAINS[s.category] || { short: s.category.split(' ')[0], group: 'engineering' }),
}));
