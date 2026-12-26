import { portfolioData } from '../data/portfolioData';

// A small BM25 index over the portfolio content. Runs entirely in the browser.
const K1 = 1.4;
const B = 0.6;

const STOPWORDS = new Set(
  ('a an and are as at be been built build by can did do does experience for from has have he his how i in is it ' +
    'jobin know me my of on or show tell that the their them they this to use used uses using was what when where ' +
    'which who with work worked you your about any').split(' ')
);

// Everyday words mapped to the vocabulary the portfolio uses.
const ALIASES = {
  study: ['university', 'degree', 'master', 'bachelor'],
  studied: ['university', 'degree', 'master', 'bachelor'],
  education: ['university', 'degree', 'master', 'bachelor'],
  college: ['university', 'degree'],
  deploy: ['docker', 'ci', 'cd', 'deployment'],
  deployed: ['docker', 'ci', 'cd', 'deployment'],
  chatbot: ['chatbots', 'conversational'],
  hire: ['contact', 'email'],
  live: ['based', 'location'],
  frontend: ['react', 'ui'],
  backend: ['fastapi', 'django'],
  database: ['postgresql', 'qdrant', 'databases'],
};

const words = (text) => text.toLowerCase().match(/[a-z0-9]+/g) || [];
const stem = (w) => (w.length > 4 ? w.replace(/(ing|ed|es|s)$/, '') : w);

function buildPassages() {
  const { personal, skills, experience, education, achievements, projects, languages } = portfolioData;
  return [
    ...projects.map((p) => ({
      source: 'Project',
      title: p.title,
      text: p.description,
      extra: p.tech.join(' '),
      href: '#projects',
    })),
    ...experience.flatMap((e) =>
      e.achievements.map((text) => ({ source: 'Experience', title: e.company, text, extra: '', href: '#experience' }))
    ),
    ...skills.map((s) => ({
      source: 'Skills',
      title: s.category,
      text: s.items.join(', '),
      extra: '',
      href: '#skills',
    })),
    ...education.map((e) => ({
      source: 'Education',
      title: e.degree,
      text: `${e.institution}, ${e.period}`,
      extra: 'degree university',
      href: '#education',
    })),
    ...achievements.map((a) => ({
      source: 'Open source',
      title: a.title,
      text: a.description,
      extra: '',
      href: '#open-source',
    })),
    {
      source: 'Contact',
      title: personal.name,
      text: `Based in ${personal.location}. Email ${personal.email}. Speaks ${languages.join(', ')}.`,
      extra: 'contact location language languages phone',
      href: '#contact',
    },
  ];
}

const passages = buildPassages().map((p) => ({
  ...p,
  tokens: words(`${p.title} ${p.text} ${p.extra}`).map(stem),
}));
const avgLength = passages.reduce((n, p) => n + p.tokens.length, 0) / passages.length;

export const passageCount = passages.length;

function queryTerms(query) {
  const terms = words(query)
    .filter((w) => !STOPWORDS.has(w))
    .flatMap((w) => [w, ...(Object.hasOwn(ALIASES, w) ? ALIASES[w] : [])])
    .map(stem);
  return [...new Set(terms)];
}

export function search(query, limit = 3) {
  const terms = queryTerms(query);
  const idf = terms.map((t) => {
    const df = passages.filter((p) => p.tokens.includes(t)).length;
    return Math.log(1 + (passages.length - df + 0.5) / (df + 0.5));
  });

  const results = passages
    .map((p) => {
      const score = terms.reduce((sum, t, i) => {
        const tf = p.tokens.filter((x) => x === t).length;
        const norm = K1 * (1 - B + (B * p.tokens.length) / avgLength);
        return sum + (idf[i] * tf * (K1 + 1)) / (tf + norm);
      }, 0);
      return { ...p, score };
    })
    .filter((p) => p.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);

  return { terms, results };
}

// Splits text into { text, hit } pieces so matched words can be marked.
export function markTerms(text, terms) {
  return text.split(/([a-z0-9]+)/i).map((piece) => ({
    text: piece,
    hit: piece !== '' && terms.includes(stem(piece.toLowerCase())),
  }));
}
