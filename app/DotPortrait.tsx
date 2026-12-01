"use client";
import { useEffect, useRef } from "react";

type P = { hx: number; hy: number; x: number; y: number; vx: number; vy: number; d: number; r: number; delay: number; ph: number };

export default function DotPortrait({ src = "/hero-poster.jpg", label = "Portrait of Abdul Hayee" }: { src?: string; label?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrapEl = wrap.current, canvas = cv.current;
    if (!wrapEl || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const DPR = Math.min(2, window.devicePixelRatio || 1);
    let W = 0, H = 0, parts: P[] = [], raf = 0, visible = true, alive = true;
    const mouse = { x: -9999, y: -9999, down: false };
    let data: Uint8ClampedArray | null = null;
    const IW = 300, IH = 360;
    const t0 = performance.now();

    const build = () => {
      if (!data) return;
      parts = [];
      const s = Math.max(W / IW, H / IH), ox = (W - IW * s) / 2, oy = (H - IH * s) / 2;
      for (let y = 0; y < IH; y++) {
        for (let x = 0; x < IW; x++) {
          const l = data[(y * IW + x) * 4] / 255;
          const nx = (x / IW - 0.5) / 0.47, ny = (y / IH - 0.46) / 0.62;
          const m = Math.max(0, Math.min(1, (1 - Math.sqrt(nx * nx + ny * ny)) / 0.35));
          if (m <= 0) continue;
          const d = (0.22 + 0.78 * Math.pow(l, 1.3)) * m;
          if (d < 0.12 || Math.random() > d * 0.95) continue;
          const hx = ox + (x + Math.random()) * s, hy = oy + (y + Math.random()) * s;
          const a = Math.random() * 6.28, rr = Math.max(W, H) * (0.4 + Math.random() * 0.8);
          parts.push({ hx, hy, x: still ? hx : W / 2 + Math.cos(a) * rr, y: still ? hy : H / 2 + Math.sin(a) * rr, vx: 0, vy: 0, d, r: (0.5 + d) * Math.max(0.8, s / 2.4), delay: Math.random() * 0.9 + (hy / H) * 0.5, ph: Math.random() * 6.28 });
        }
      }
    };

    const size = () => {
      const r = wrapEl.getBoundingClientRect();
      W = r.width; H = r.height;
      canvas.width = W * DPR; canvas.height = H * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      build();
      if (still) draw(99);
    };

    const draw = (t: number) => {
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
      const R = Math.max(60, Math.min(W, H) * 0.16), R2 = R * R;
      for (const p of parts) {
        const k = Math.min(1, Math.max(0, (t - p.delay * 1.2) / 1.6)), e = 1 - Math.pow(1 - k, 3);
        let tx = p.hx + Math.sin(t * 1.3 + p.ph) * 0.5, ty = p.hy + Math.cos(t * 1.1 + p.ph) * 0.5;
        if (k < 1) { tx = p.x + (tx - p.x) * e; ty = p.y + (ty - p.y) * e; p.x = tx; p.y = ty; }
        else {
          const dx = p.x - mouse.x, dy = p.y - mouse.y, q = dx * dx + dy * dy;
          if (q < R2) { const dd = Math.sqrt(q) + 0.001, f = (1 - dd / R) * (mouse.down ? -2.4 : 2.2); p.vx += (dx / dd) * f * 3; p.vy += (dy / dd) * f * 3; }
          p.vx += (tx - p.x) * 0.045; p.vy += (ty - p.y) * 0.045; p.vx *= 0.86; p.vy *= 0.86;
          p.x += p.vx; p.y += p.vy;
        }
        const sp = Math.min(1, (Math.abs(p.vx) + Math.abs(p.vy)) / 6), a = (0.35 + p.d * 0.65) * Math.min(1, e * 1.3);
        ctx.fillStyle = sp > 0.12 ? `rgba(0,255,90,${Math.min(1, a + sp * 0.4)})` : `rgba(240,236,226,${a})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (1 + sp * 0.5), 0, 6.2832); ctx.fill();
      }
    };

    const loop = (now: number) => {
      if (!alive) return;
      if (visible) draw((now - t0) / 1000);
      raf = requestAnimationFrame(loop);
    };

    const img = new Image();
    img.onload = () => {
      const o = document.createElement("canvas"); o.width = IW; o.height = IH;
      const x = o.getContext("2d"); if (!x) return;
      x.drawImage(img, 340 * (img.width / 1280), 0, 600 * (img.width / 1280), img.height, 0, 0, IW, IH);
      data = x.getImageData(0, 0, IW, IH).data;
      size();
      if (!still) raf = requestAnimationFrame(loop);
    };
    img.src = src;

    const pos = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const leave = () => { mouse.x = mouse.y = -9999; mouse.down = false; };
    const down = () => { mouse.down = true; };
    const up = () => { mouse.down = false; };
    canvas.addEventListener("pointermove", pos);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointerup", up);
    const ro = new ResizeObserver(size); ro.observe(wrapEl);
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; }); io.observe(wrapEl);
    return () => { alive = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); canvas.removeEventListener("pointermove", pos); canvas.removeEventListener("pointerleave", leave); canvas.removeEventListener("pointerdown", down); canvas.removeEventListener("pointerup", up); };
  }, [src]);

  return (
    <div ref={wrap} className="ab-photo ab-dots" role="img" aria-label={label}>
      <canvas ref={cv} />
    </div>
  );
}
