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

// Where each point rests once the page is scrolled: spread over the screen as
// [x, y, depth, rank]. Only low-ranked points stay visible (see `view.keep`),
// so the text on top stays easy to read.
const field = Array.from({ length: COUNT }, (_, i) => [
  noise(i + 31),
  noise(i + 47),
  noise(i + 71),
  noise(i + 59),
]);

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

// `view` is the canvas size plus where the shape sits; `spread` runs from
// 0 (shape in the hero) to 1 (points spread over the page as a backdrop).
function draw(ctx, sprites, shapes, view, t, tilt, spread) {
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
  const scale = view.size * 0.385;

  ctx.clearRect(0, 0, view.width, view.height);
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
    let x = view.x + a[0] * near * scale;
    let y = view.y + a[1] * near * scale;
    let dot = view.size * (0.007 + 0.013 * depth);
    let alpha = 0.12 + 0.88 * depth * depth;

    const out = ease(clamp(spread * 1.45 - delays[i]));
    if (out > 0) {
      const [fx, fy, fz, rank] = field[i];
      x += (fx * view.width - x) * out;
      y += (fy * view.height - y) * out;
      dot += (4 + fz * 6 - dot) * out;
      alpha += ((rank < view.keep ? 0.08 + 0.26 * fz : 0) - alpha) * out;
    }
    if (alpha < 0.01) continue;

    ctx.globalAlpha = alpha;
    ctx.drawImage(sprites[Math.round(clamp((a[1] + 1) / 2) * (SHADES - 1))], x - dot / 2, y - dot / 2, dot, dot);
  }
}

export default function AiOrb() {
  const slotRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const slot = slotRef.current;
    const canvas = canvasRef.current;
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
    const view = { width: 0, height: 0, x: 0, y: 0, size: 0, keep: 0 };
    let time = 0;
    let last = 0;
    let frame = 0;
    let running = false;
    let active = true;

    // Wait for the heading font so the letters match the page.
    const setLetters = () => {
      if (active) text.points = letters();
    };
    document.fonts.load('800 220px Orbitron', 'AI').then(setLetters, setLetters);

    // Draws one frame and returns how far the points have spread (0 to 1).
    // The shape starts to break up once its slot passes the middle of the screen.
    const render = () => {
      const box = slot.getBoundingClientRect();
      view.size = box.width;
      view.x = box.left + box.width / 2;
      view.y = box.top + box.height / 2;
      const still = reduced.matches;
      const spread = still ? 0 : clamp((view.height * 0.5 - view.y) / (view.height * 0.4));
      draw(ctx, sprites, shapes, view, still ? 0 : time, tilt, spread);
      return spread;
    };

    const tick = (now) => {
      time += Math.min(Math.max(now - last, 0), 50) / 1000; // the first frame can predate `last`
      last = now;
      tilt.x += (pointer.x - tilt.x) * 0.05;
      tilt.y += (pointer.y - tilt.y) * 0.05;
      // Once fully spread the backdrop is still, so the loop can rest.
      running = render() < 1;
      if (running) frame = requestAnimationFrame(tick);
    };

    // Starts the loop if it should be running; otherwise draws a single frame.
    const update = () => {
      if (running) return;
      cancelAnimationFrame(frame);
      if (reduced.matches) {
        frame = requestAnimationFrame(render);
      } else {
        running = true;
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    const onMotionChange = () => {
      running = false;
      update();
    };

    const onPointer = (e) => {
      if (e.pointerType !== 'mouse') return;
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const resizer = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      view.width = canvas.clientWidth;
      view.height = canvas.clientHeight;
      // Smaller screens keep fewer backdrop points, so the density stays even.
      view.keep = Math.min(0.35, (view.width * view.height) / 3.4e6);
      canvas.width = view.width * dpr;
      canvas.height = view.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      render();
      update();
    });

    resizer.observe(canvas);
    resizer.observe(slot);
    reduced.addEventListener('change', onMotionChange);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('pointermove', onPointer, { passive: true });

    return () => {
      active = false;
      cancelAnimationFrame(frame);
      resizer.disconnect();
      reduced.removeEventListener('change', onMotionChange);
      window.removeEventListener('scroll', update);
      window.removeEventListener('pointermove', onPointer);
    };
  }, []);

  // The slot holds the shape's place in the hero; the canvas covers the whole
  // screen behind the page so the points can spread out as the visitor scrolls.
  return (
    <div ref={slotRef} className="orb" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
