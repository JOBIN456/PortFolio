import React, { useEffect, useRef } from 'react';

const COUNT = 2400;
const HOLD = 4.2; // seconds each shape stays
const MORPH = 1.8; // seconds to change into the next one
const SHADES = 24;
const GREEN = [23, 202, 128];
const CYAN = [0, 210, 255];
const GOLDEN = Math.PI * (3 - Math.sqrt(5));

// Repeatable pseudo-random value from 0 to 1.
const noise = (n) => {
  const v = Math.sin(n * 127.1) * 43758.5453;
  return v - Math.floor(v);
};

const delays = Array.from({ length: COUNT }, (_, i) => noise(i + 1) * 0.45);

const orb = Array.from({ length: COUNT }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / COUNT;
  const r = Math.sqrt(1 - y * y);
  return [Math.cos(i * GOLDEN) * r, y, Math.sin(i * GOLDEN) * r];
});

const ring = Array.from({ length: COUNT }, (_, i) => {
  const around = (i / COUNT) * Math.PI * 2;
  const tube = i * GOLDEN;
  const r = 0.82 + 0.3 * Math.cos(tube);
  return [Math.cos(around) * r, 0.3 * Math.sin(tube), Math.sin(around) * r];
});

// Places the points inside the letters "AI", set in the heading font.
function letters() {
  const w = 480;
  const h = 260;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.font = '800 220px Orbitron, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('AI', w / 2, h / 2);
  const { data } = ctx.getImageData(0, 0, w, h);

  const inside = [];
  for (let y = 0; y < h; y += 2) {
    for (let x = 0; x < w; x += 2) {
      if (data[(y * w + x) * 4 + 3] > 128) inside.push([x, y]);
    }
  }
  if (inside.length === 0) return orb;
  return Array.from({ length: COUNT }, (_, i) => {
    const [x, y] = inside[Math.floor(noise(i + 7) * inside.length)];
    return [(x - w / 2) / 125, (y - h / 2) / 125, (noise(i + 13) - 0.5) * 0.32];
  });
}

// One soft glowing dot per shade, drawn once and reused for speed.
function makeSprites() {
  return Array.from({ length: SHADES }, (_, i) => {
    const rgb = GREEN.map((c, k) => Math.round(c + ((CYAN[k] - c) * i) / (SHADES - 1))).join(',');
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 32;
    const ctx = canvas.getContext('2d');
    const glow = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    glow.addColorStop(0, `rgba(${rgb},1)`);
    glow.addColorStop(0.3, `rgba(${rgb},0.95)`);
    glow.addColorStop(0.42, `rgba(${rgb},0.25)`);
    glow.addColorStop(1, `rgba(${rgb},0)`);
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 32, 32);
    return canvas;
  });
}

const clamp = (v) => Math.min(1, Math.max(0, v));
const ease = (v) => v * v * (3 - 2 * v);

function draw(ctx, sprites, shapes, size, t, tilt) {
  const step = HOLD + MORPH;
  const index = Math.floor(t / step) % shapes.length;
  const from = shapes[index];
  const to = shapes[(index + 1) % shapes.length];
  const progress = clamp(((t % step) - HOLD) / MORPH);

  // Each shape turns in its own way: the letters only sway, so they stay readable.
  const pose = (shape) => {
    const yaw = (shape.sway ? Math.sin(t * 0.6) * 0.35 : t * 0.25) + tilt.x * 0.5;
    const pitch = shape.pitch + tilt.y * 0.35;
    return [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
  };
  const place = (shape, [cy, sy, cp, sp], i, out) => {
    let [x, y, z] = shape.points[i];
    if (shape.ripple) {
      const swell = 1 + 0.06 * Math.sin(y * 4 + x * 2 + t * 0.9) + 0.035 * Math.sin(z * 5 - t * 0.7);
      x *= swell;
      y *= swell;
      z *= swell;
    }
    const x1 = x * cy + z * sy;
    const z1 = z * cy - x * sy;
    out[0] = x1;
    out[1] = y * cp - z1 * sp;
    out[2] = z1 * cp + y * sp;
  };

  const poseA = pose(from);
  const poseB = pose(to);
  const a = [0, 0, 0];
  const b = [0, 0, 0];
  const scale = size * 0.385;

  ctx.clearRect(0, 0, size, size);
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < COUNT; i += 1) {
    place(from, poseA, i, a);
    const k = ease(clamp((progress - delays[i]) / 0.55));
    if (k > 0) {
      place(to, poseB, i, b);
      const burst = 1 + Math.sin(k * Math.PI) * 0.22;
      for (let n = 0; n < 3; n += 1) a[n] = (a[n] + (b[n] - a[n]) * k) * burst;
    }
    const depth = clamp((a[2] + 1.1) / 2.2);
    const near = 3.6 / (3.6 - a[2]);
    const dot = size * (0.007 + 0.013 * depth);
    ctx.globalAlpha = 0.12 + 0.88 * depth * depth;
    ctx.drawImage(
      sprites[Math.round(clamp((a[1] + 1) / 2) * (SHADES - 1))],
      size / 2 + a[0] * near * scale - dot / 2,
      size / 2 + a[1] * near * scale - dot / 2,
      dot,
      dot
    );
  }
}

export default function AiOrb() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sprites = makeSprites();
    const text = { points: orb, sway: true, pitch: 0 };
    const shapes = [
      { points: orb, ripple: true, pitch: 0.25 },
      text,
      { points: ring, pitch: 0.75 },
    ];
    const tilt = { x: 0, y: 0 };
    const pointer = { x: 0, y: 0 };
    let size = 0;
    let time = 0;
    let last = 0;
    let frame = 0;
    let visible = true;
    let active = true;

    // Wait for the heading font so the letters match the page.
    const setLetters = () => {
      if (active) text.points = letters();
    };
    document.fonts.load('800 220px Orbitron', 'AI').then(setLetters, setLetters);

    const render = () => draw(ctx, sprites, shapes, size, reduced.matches ? 0 : time, tilt);

    const tick = (now) => {
      time += Math.min(Math.max(now - last, 0), 50) / 1000; // the first frame can predate `last`
      last = now;
      tilt.x += (pointer.x - tilt.x) * 0.05;
      tilt.y += (pointer.y - tilt.y) * 0.05;
      render();
      frame = requestAnimationFrame(tick);
    };

    // Runs only while on screen, and holds still if the visitor prefers less motion.
    const update = () => {
      cancelAnimationFrame(frame);
      if (visible && !reduced.matches) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      } else {
        render();
      }
    };

    const onPointer = (e) => {
      if (e.pointerType !== 'mouse') return;
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const resizer = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = canvas.clientWidth;
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      render();
    });
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });

    resizer.observe(canvas);
    watcher.observe(canvas);
    reduced.addEventListener('change', update);
    window.addEventListener('pointermove', onPointer, { passive: true });

    return () => {
      active = false;
      cancelAnimationFrame(frame);
      resizer.disconnect();
      watcher.disconnect();
      reduced.removeEventListener('change', update);
      window.removeEventListener('pointermove', onPointer);
    };
  }, []);

  return <canvas ref={ref} className="orb" aria-hidden="true" />;
}
