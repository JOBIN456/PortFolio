import React, { useMemo, useState } from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { markTerms, passageCount, search } from '../lib/search';

const PROMPTS = [
  'Have you built RAG pipelines?',
  'Show me computer vision work',
  'How do you deploy models?',
  'Where did you study?',
];

export default function AskPanel() {
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState(PROMPTS[0]);
  const { terms, results } = useMemo(() => search(query), [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!draft.trim()) return;
    setQuery(draft.trim());
    setDraft('');
  };

  return (
    <div className="ask" role="search" aria-label="Ask this portfolio">
      <div className="ask-head">
        <h2>Ask my portfolio</h2>
        <span className="mono">BM25, {passageCount} passages</span>
      </div>

      <div className="ask-body" aria-live="polite">
        <p className="ask-query">{query}</p>

        {results.length > 0 ? (
          <ol className="ask-results">
            {results.map((r) => (
              <li key={r.title + r.text}>
                <a href={r.href}>
                  <span className="ask-meta mono">
                    <span>{r.source}</span>
                    <span title="BM25 relevance score">{r.score.toFixed(2)}</span>
                  </span>
                  <span className="ask-title">
                    {r.title} <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                  <span className="ask-text">
                    {markTerms(r.text, terms).map((part, i) =>
                      part.hit ? <mark key={i}>{part.text}</mark> : part.text
                    )}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        ) : (
          <p className="ask-empty">
            Nothing on this page matches that. Try a tool name like LangGraph or YOLO, or{' '}
            <a href="#contact">ask me directly</a>.
          </p>
        )}
      </div>

      <div className="ask-foot">
        <div className="ask-prompts">
          {PROMPTS.map((p) => (
            <button key={p} type="button" aria-pressed={query === p} onClick={() => setQuery(p)}>
              {p}
            </button>
          ))}
        </div>
        <form className="ask-form" onSubmit={handleSubmit}>
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Ask about a skill, project or role"
            aria-label="Your question"
          />
          <button type="submit" aria-label="Search the portfolio">
            <ArrowUp size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}
