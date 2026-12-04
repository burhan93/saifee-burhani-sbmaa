"use client";

import { useEffect, useRef } from "react";

/**
 * Home hero background: a slow "bell resonance" field (raw WebGL1) with rising embers (2D canvas).
 * Adapted from the free AnimatedWebs "Bell Field" template (free licence: personal and commercial
 * sites; the prompt may not be resold), recoloured to the SBMAA palette.
 *
 * - Decorative only: both canvases are aria-hidden and ignore the pointer; the hero copy is real DOM.
 * - The field is centred to the right on wide screens so the headline area stays quiet.
 * - Pauses off-screen (IntersectionObserver) and in background tabs (visibilitychange).
 * - prefers-reduced-motion or the accessibility widget's "stop motion": one still frame.
 * - No WebGL: the CSS gradient on .hero__bg shows instead.
 * - Performance: starts only after the page has loaded and the main thread is idle (the CSS gradient
 *   shows until then and the field fades in), and the soft field renders at reduced resolution.
 */

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const FRAG = `precision mediump float;
uniform vec2 uRes;uniform float uT;uniform vec2 uC;uniform float uStrike;
const float PI=3.14159265;
float bess(float x){return cos(x-0.785398)/sqrt(1.+abs(x));}
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*uRes)/uRes.y*2.;
  vec2 d=uv-uC;float r=length(d);float a=atan(d.y,d.x);float t=uT;
  float ang=3.+1.6*sin(.37*t)+sin(.19*t+1.7);
  float k=3.1+sin(.23*t+.6);
  float f=bess(r*k*PI-t*2.2)*cos(ang*a+t*.5)+bess(r*k*1.6*PI+t*1.4)*cos((ang*2.+1.)*a-t*.31)*.30;
  float node=1.-smoothstep(0.,.075+.075*r,abs(f));
  float anti=smoothstep(.40,.95,abs(f));
  float crown=smoothstep(.14,.92,r)*(1.-smoothstep(1.6,2.6,r)*.6);
  vec3 deep=vec3(.051,.071,.098);   /* #0d1219 */
  vec3 slate=vec3(.29,.35,.44);     /* #4a5a70 */
  vec3 red=vec3(.77,.22,.24);       /* #c4383e */
  vec3 ash=vec3(.96,.86,.86);       /* #f4dcdc */
  vec3 col=deep;
  col=mix(col,slate,node*crown*.55);
  col=mix(col,red,anti*crown*.62);
  col+=ash*pow(node,3.)*crown*.10;
  float ring=smoothstep(.06,0.,abs(r-uStrike*2.3))*(1.-uStrike);
  col+=mix(red,ash,.35)*ring*.55;
  col+=(hash(gl_FragCoord.xy)-.5)*.022;
  gl_FragColor=vec4(col,1.);
}`;

const EMBERS = 58;
const STRIKE_EVERY = 8.2;
const STRIKE_LEN = 2.4;

export default function BellField() {
  const glRef = useRef(null);
  const emberRef = useRef(null);

  useEffect(() => {
    let cleanup = () => {};
    let cancelled = false;
    const boot = () => {
      if (!cancelled) cleanup = init() || (() => {});
    };
    const idle = () => (window.requestIdleCallback ? requestIdleCallback(boot, { timeout: 2500 }) : setTimeout(boot, 600));
    let timer;
    const onLoad = () => (timer = setTimeout(idle, 400));
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    return () => {
      cancelled = true;
      clearTimeout(timer);
      window.removeEventListener("load", onLoad);
      cleanup();
    };
  }, []);

  function init() {
    const cv = glRef.current;
    const ec = emberRef.current;
    const hero = cv?.closest(".hero");
    if (!cv || !ec || !hero) return undefined;

    const gl = cv.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return undefined; // CSS gradient fallback stays visible
    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return undefined;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return undefined;
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uRes = gl.getUniformLocation(prog, "uRes");
    const uT = gl.getUniformLocation(prog, "uT");
    const uC = gl.getUniformLocation(prog, "uC");
    const uStrike = gl.getUniformLocation(prog, "uStrike");

    const ctx = ec.getContext("2d");
    const root = document.documentElement;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const still = () => mq.matches || root.classList.contains("a11y-motion");

    let w = 0, h = 0, dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = hero.clientWidth;
      h = hero.clientHeight;
      // The field is soft, so it renders at reduced resolution and the browser scales it up.
      const glScale = w < 900 ? 0.4 : 0.5;
      cv.width = Math.max(1, Math.round(w * dpr * glScale));
      cv.height = Math.max(1, Math.round(h * dpr * glScale));
      ec.width = Math.round(w * dpr);
      ec.height = Math.round(h * dpr);
      gl.viewport(0, 0, cv.width, cv.height);
    };

    const embers = Array.from({ length: EMBERS }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.4 + Math.random() * 1.4,
      v: 0.1 + Math.random() * 0.26,
      ph: Math.random() * Math.PI * 2,
      hot: Math.random() < 0.55,
    }));

    // Field centre in shader units (y spans -1..1): right of the headline on wide screens, low on phones.
    const base = () => (w >= 900 ? [(w / h) * 0.55, -0.05] : [0, -0.55]);
    let cx = base()[0], cy = base()[1];
    let tx = 0, ty = 0;
    const onMove = (e) => {
      const rect = hero.getBoundingClientRect();
      tx = ((e.clientX - rect.left) / rect.width - 0.5) * 0.22;
      ty = -((e.clientY - rect.top) / rect.height - 0.5) * 0.22;
    };

    let strikeAt = 1.7; // first auto-strike
    const onDown = (e) => {
      if (e.target.closest("a, button, input, select, textarea")) return;
      strikeAt = clock;
    };

    let clock = 0, last = 0, raf = 0, visible = true;
    const draw = (t) => {
      const [bx, by] = base();
      cx += (bx + tx - cx) * 0.04;
      cy += (by + ty - cy) * 0.04;
      let s = (t - strikeAt) / STRIKE_LEN;
      if (s > 1) {
        strikeAt += Math.ceil((t - strikeAt) / STRIKE_EVERY) * STRIKE_EVERY;
        s = (t - strikeAt) / STRIKE_LEN;
      }
      gl.uniform2f(uRes, cv.width, cv.height);
      gl.uniform1f(uT, t);
      gl.uniform2f(uC, cx, cy);
      gl.uniform1f(uStrike, s >= 0 && s <= 1 ? s : 1);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!cv.classList.contains("is-live")) cv.classList.add("is-live");

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      for (const m of embers) {
        const tw = 0.45 + 0.55 * Math.sin(t * 1.7 + m.ph * 3);
        const x = m.x * w + Math.sin(t * 0.6 + m.ph) * 0.13 * 60;
        ctx.globalAlpha = 0.25 + 0.5 * tw;
        ctx.fillStyle = m.hot ? "#ff8a8f" : "#c9d3e0";
        ctx.beginPath();
        ctx.arc(x, m.y * h, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    const step = (now) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      clock += dt;
      for (const m of embers) {
        m.y -= (m.v * 60 * dt) / h;
        if (m.y < -0.02) { m.y = 1.02; m.x = Math.random(); }
      }
      draw(clock);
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
    const renderStill = () => {
      stop();
      strikeAt = 12 - STRIKE_LEN / 3; // ring caught a third of the way out
      cx = base()[0]; cy = base()[1]; tx = ty = 0;
      draw(12);
    };
    const sync = () => (still() ? renderStill() : start());

    resize();
    sync();

    const ro = new ResizeObserver(() => {
      resize();
      if (!raf) draw(still() ? 12 : clock);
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
    hero.addEventListener("pointerdown", onDown);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      mq.removeEventListener("change", sync);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerdown", onDown);
    };
  }

  return (
    <>
      <canvas ref={glRef} className="hero__field" aria-hidden="true" />
      <canvas ref={emberRef} className="hero__embers" aria-hidden="true" />
    </>
  );
}
