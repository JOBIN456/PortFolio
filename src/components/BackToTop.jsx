import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';

const RADIUS = 23;
const LENGTH = 2 * Math.PI * RADIUS;

// Appears after the first screen. The ring around it fills as the page is read.
export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const ring = useRef(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      ring.current.style.strokeDashoffset = LENGTH * (1 - progress);
      setVisible(window.scrollY > window.innerHeight * 0.6);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <button
      type="button"
      className={visible ? 'to-top show' : 'to-top'}
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label="Back to top"
    >
      <svg className="to-top-progress" viewBox="0 0 52 52" aria-hidden="true">
        <defs>
          <linearGradient id="to-top-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#17ca80" />
            <stop offset="1" stopColor="#00d2ff" />
          </linearGradient>
        </defs>
        <circle className="to-top-track" cx="26" cy="26" r={RADIUS} />
        <circle
          ref={ring}
          className="to-top-ring"
          cx="26"
          cy="26"
          r={RADIUS}
          style={{ strokeDasharray: LENGTH, strokeDashoffset: LENGTH }}
        />
      </svg>
      <span className="to-top-arrow">
        <ArrowUp size={20} aria-hidden="true" />
      </span>
    </button>
  );
}
