import React, { useEffect, useRef } from 'react';

const COUNT = 1100;
const GREEN = [23, 202, 128];
const CYAN = [0, 210, 255];

// Points spread evenly over a unit sphere (Fibonacci lattice).
const points = Array.from({ length: COUNT }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / COUNT;
  const ring = Math.sqrt(1 - y * y);
  const angle = i * Math.PI * (3 - Math.sqrt(5));
  const mix = (y + 1) / 2;
  const color = GREEN.map((c, k) => Math.round(c + (CYAN[k] - c) * mix)).join(',');
  return { x: Math.cos(angle) * ring, y, z: Math.sin(angle) * ring, color: `rgb(${color})` };
});

function draw(ctx, size, t) {
  const spin = t * 0.16;
  const cos = Math.cos(spin);
  const sin = Math.sin(spin);
  const radius = size * 0.39;

  ctx.clearRect(0, 0, size, size);
  points.forEach((p) => {
    // A slow ripple moves over the surface so it isn't a rigid ball.
    const swell = 1 + 0.07 * Math.sin(p.y * 4 + p.x * 2 + t * 0.7) + 0.04 * Math.sin(p.z * 5 - t * 0.5);
    const x = (p.x * cos + p.z * sin) * swell;
    const z = (p.z * cos - p.x * sin) * swell;
    const depth = Math.min(1, Math.max(0, (z + 1.1) / 2.2));

    ctx.globalAlpha = 0.1 + 0.9 * depth * depth;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(size / 2 + x * radius, size / 2 + p.y * swell * radius, size * (0.0015 + 0.0032 * depth), 0, Math.PI * 2);
    ctx.fill();
  });
}

export default function AiOrb() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let size = 0;
    let time = 0;
    let last = 0;
    let frame = 0;
    let visible = true;

    const tick = (now) => {
      time += Math.min(now - last, 50) / 1000;
      last = now;
      draw(ctx, size, time);
      frame = requestAnimationFrame(tick);
    };

    // Runs only while on screen, and holds still if the visitor prefers less motion.
    const update = () => {
      cancelAnimationFrame(frame);
      if (visible && !reduced.matches) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      } else {
        draw(ctx, size, time);
      }
    };

    const resizer = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = canvas.clientWidth;
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(ctx, size, time);
    });
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });

    resizer.observe(canvas);
    watcher.observe(canvas);
    reduced.addEventListener('change', update);

    return () => {
      cancelAnimationFrame(frame);
      resizer.disconnect();
      watcher.disconnect();
      reduced.removeEventListener('change', update);
    };
  }, []);

  return <canvas ref={ref} className="orb" aria-hidden="true" />;
}
