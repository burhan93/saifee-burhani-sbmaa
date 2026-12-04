"use client";

import { useEffect, useRef } from "react";

/**
 * Home hero overlay: drifting nodes that link up when close, a quiet "network of members" motif laid
 * over the conference photo. Adapted from the free AnimatedWebs "Constellation Field" template (free
 * licence: personal and commercial sites; the prompt may not be resold), recoloured to the SBMAA palette.
 *
 * - Decorative only: aria-hidden, ignores the pointer; the hero copy is real DOM.
 * - A CSS mask fades the field behind the headline so the white text keeps its contrast.
 * - Starts after the page has loaded and the main thread is idle; pauses off-screen and in hidden tabs.
 * - prefers-reduced-motion or the accessibility widget's "stop motion": one still frame.
 */

const REACH = 160; // px: pairs closer than this are linked
const POINTER_RADIUS = 220;

export default function ConstellationField() {
  const ref = useRef(null);

  useEffect(() => {
    let cleanup = () => {};
    let cancelled = false;
    const boot = () => {
      if (!cancelled) cleanup = init(ref.current) || (() => {});
    };
    let timer;
    const onLoad = () =>
      (timer = setTimeout(() => (window.requestIdleCallback ? requestIdleCallback(boot, { timeout: 2500 }) : boot()), 300));
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    return () => {
      cancelled = true;
      clearTimeout(timer);
      window.removeEventListener("load", onLoad);
      cleanup();
    };
  }, []);

  return <canvas ref={ref} className="hero__constellation" aria-hidden="true" />;
}

function init(cv) {
  const hero = cv?.closest(".hero");
  const ctx = cv?.getContext("2d");
  if (!hero || !ctx) return undefined;

  const root = document.documentElement;
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  const still = () => mq.matches || root.classList.contains("a11y-motion");

  let w = 0, h = 0, dpr = 1, nodes = [];
  const seed = () => {
    const n = w < 768 ? 40 : 85;
    nodes = Array.from({ length: n }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() * 2 - 1) * 0.15,
      vy: (Math.random() * 2 - 1) * 0.15,
      r: 1.8 + Math.random() * 2.4,
      red: Math.random() < 0.28,
    }));
  };
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const nw = hero.clientWidth, nh = hero.clientHeight;
    const reseed = !nodes.length || Math.abs(nw - w) > 80;
    w = nw; h = nh;
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
    if (reseed) seed();
  };

  let px = -1e4, py = -1e4;
  const onMove = (e) => {
    const r = hero.getBoundingClientRect();
    px = e.clientX - r.left;
    py = e.clientY - r.top;
  };
  const onLeave = () => { px = py = -1e4; };

  const draw = (now) => {
    const t = now / 1000;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 1;
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const d2 = dx * dx + dy * dy;
        if (d2 > REACH * REACH) continue;
        const alpha = (0.22 + 0.55 * (1 - Math.sqrt(d2) / REACH)) * 0.55;
        ctx.strokeStyle = a.red && b.red ? `rgba(255,123,128,${alpha})` : `rgba(236,226,226,${alpha})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
    for (const n of nodes) {
      const pulse = 0.78 + 0.22 * Math.sin(t + n.x);
      const col = n.red ? "255,94,100" : "246,238,238";
      ctx.fillStyle = `rgba(${col},${0.28 * pulse})`;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r * 2.4 * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = `rgba(${col},${0.9 * pulse})`;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r * pulse, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  let raf = 0, visible = true, last = 0;
  const step = (now) => {
    const k = last ? Math.min(3, (now - last) / 16.67) : 1; // frame-rate independent drift
    last = now;
    for (const n of nodes) {
      const dx = px - n.x, dy = py - n.y;
      if (dx * dx + dy * dy < POINTER_RADIUS * POINTER_RADIUS) {
        n.x += dx * 0.005 * k;
        n.y += dy * 0.005 * k;
      }
      n.x += n.vx * k;
      n.y += n.vy * k;
      if (n.x < 0 || n.x > w) { n.vx *= -1; n.x = Math.max(0, Math.min(w, n.x)); }
      if (n.y < 0 || n.y > h) { n.vy *= -1; n.y = Math.max(0, Math.min(h, n.y)); }
    }
    draw(now);
    raf = requestAnimationFrame(step);
  };
  const start = () => {
    if (raf || still() || !visible || document.hidden) return;
    last = 0;
    raf = requestAnimationFrame(step);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };
  const sync = () => {
    if (still()) {
      stop();
      draw(0);
    } else start();
  };

  resize();
  draw(0);
  cv.classList.add("is-live");
  sync();

  const ro = new ResizeObserver(() => {
    resize();
    if (!raf) draw(0);
  });
  ro.observe(hero);
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    visible ? start() : stop();
  });
  io.observe(hero);
  const onVis = () => (document.hidden ? stop() : start());
  document.addEventListener("visibilitychange", onVis);
  mq.addEventListener("change", sync);
  const mo = new MutationObserver(sync);
  mo.observe(root, { attributes: true, attributeFilter: ["class"] });
  hero.addEventListener("pointermove", onMove);
  hero.addEventListener("pointerleave", onLeave);

  return () => {
    stop();
    ro.disconnect();
    io.disconnect();
    mo.disconnect();
    document.removeEventListener("visibilitychange", onVis);
    mq.removeEventListener("change", sync);
    hero.removeEventListener("pointermove", onMove);
    hero.removeEventListener("pointerleave", onLeave);
  };
}
