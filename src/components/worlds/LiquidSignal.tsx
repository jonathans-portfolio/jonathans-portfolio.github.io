"use client";

import { useEffect, useRef, useState } from "react";
import { useReduced } from "@/components/motion/MotionProvider";
import { PlayToggle } from "@/components/motion/PlayToggle";
import { useInView, useRaf } from "@/lib/hooks";

const VERT = `attribute vec2 p; varying vec2 vUv; void main(){ vUv = p*0.5+0.5; gl_Position = vec4(p,0.,1.); }`;

// Domain-warped fbm flowing through a type mask, plus cursor ripples.
const FRAG = `
precision highp float;
varying vec2 vUv;
uniform float uTime; uniform vec2 uRes; uniform sampler2D uText; uniform float uWarp;
uniform vec3 uRip[8];
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x), u.y); }
float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<5;i++){ v+=a*noise(p); p*=2.03; a*=.5; } return v; }
void main(){
  vec2 uv = vUv; float asp = uRes.x/uRes.y; vec2 q = vec2(uv.x*asp, uv.y);
  float t = uTime*0.12;
  // ripples
  vec2 rip = vec2(0.);
  for(int i=0;i<8;i++){ vec3 r = uRip[i]; if(r.z>0.){ vec2 d = q - vec2(r.x*asp, r.y); float L = length(d); float age = uTime - r.z;
      float w = sin(L*48. - age*9.) * exp(-age*1.6) * exp(-L*5.); rip += normalize(d+1e-4) * w * 0.035; } }
  vec2 w1 = vec2(fbm(q*1.6 + t), fbm(q*1.6 - t + 4.1));
  vec2 w2 = vec2(fbm(q*2.2 + w1*2.4 + vec2(1.7,9.2) + t*1.3), fbm(q*2.2 + w1*2.4 + vec2(8.3,2.8) - t));
  vec2 disp = (w2 - 0.5) * uWarp + rip;
  float text = texture2D(uText, uv + disp*vec2(1./asp,1.)).r;
  float f = fbm(q*3. + w2*3.);
  vec3 ice = vec3(0.604,0.843,1.0), pink = vec3(1.0,0.435,0.847), deep = vec3(0.02,0.024,0.04);
  vec3 col = mix(deep, mix(ice*0.35, pink*0.28, smoothstep(0.35,0.75,w2.x)), smoothstep(0.25,0.95,f));
  vec3 inkCol = mix(ice, pink, smoothstep(0.3,0.8, w1.y + length(rip)*6.));
  col = mix(col, inkCol, text);
  col += length(rip)*2.2*ice;
  float vig = smoothstep(1.25, 0.35, length(uv-0.5)*1.6);
  gl_FragColor = vec4(col*vig, 1.);
}`;

export default function LiquidSignal() {
  const reduced = useReduced();
  const [playing, setPlaying] = useState(!reduced);
  const [warp, setWarp] = useState(0.22);
  const [failed, setFailed] = useState(false);
  const [melted, setMelted] = useState(reduced);
  const [glitch, setGlitch] = useState(0);
  const recent = useRef<number[]>([]);

  // restart the glitch animation on the same canvas (remounting would lose the GL context)
  useEffect(() => {
    const c = canvas.current;
    if (!glitch || !c || reduced) return;
    c.classList.remove("glitching");
    void c.offsetWidth;
    c.classList.add("glitching");
  }, [glitch, reduced]);
  const canvas = useRef<HTMLCanvasElement>(null);
  const gl = useRef<{ ctx: WebGLRenderingContext; u: Record<string, WebGLUniformLocation | null>; tex: WebGLTexture } | null>(null);
  const ripples = useRef<number[]>(new Array(24).fill(0));
  const rIndex = useRef(0);
  const time = useRef(3);
  const fps = useRef<HTMLSpanElement>(null);
  const tRead = useRef<HTMLSpanElement>(null);
  const [wrap, inView] = useInView<HTMLDivElement>();

  useEffect(() => setPlaying(!reduced), [reduced]);

  useEffect(() => {
    const c = canvas.current!;
    const ctx = c.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!ctx) {
      setFailed(true);
      return;
    }
    const sh = (type: number, src: string) => {
      const s = ctx.createShader(type)!;
      ctx.shaderSource(s, src);
      ctx.compileShader(s);
      return s;
    };
    const prog = ctx.createProgram()!;
    ctx.attachShader(prog, sh(ctx.VERTEX_SHADER, VERT));
    ctx.attachShader(prog, sh(ctx.FRAGMENT_SHADER, FRAG));
    ctx.linkProgram(prog);
    if (!ctx.getProgramParameter(prog, ctx.LINK_STATUS)) {
      setFailed(true);
      return;
    }
    ctx.useProgram(prog);
    const buf = ctx.createBuffer();
    ctx.bindBuffer(ctx.ARRAY_BUFFER, buf);
    ctx.bufferData(ctx.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), ctx.STATIC_DRAW);
    const loc = ctx.getAttribLocation(prog, "p");
    ctx.enableVertexAttribArray(loc);
    ctx.vertexAttribPointer(loc, 2, ctx.FLOAT, false, 0, 0);

    // the word, drawn once into a texture
    const tc = document.createElement("canvas");
    tc.width = 2048;
    tc.height = 1024;
    const t2 = tc.getContext("2d")!;
    const draw = () => {
      t2.fillStyle = "#000";
      t2.fillRect(0, 0, 2048, 1024);
      t2.fillStyle = "#fff";
      t2.textAlign = "center";
      t2.textBaseline = "middle";
      const fam = getComputedStyle(document.documentElement).getPropertyValue("--font-anybody").trim() || "sans-serif";
      t2.font = `800 470px ${fam}, sans-serif`;
      t2.save();
      t2.translate(1024, 520);
      t2.scale(1, -1);
      t2.fillText("SIGNAL", 0, 0);
      t2.restore();
      ctx.bindTexture(ctx.TEXTURE_2D, tex);
      ctx.texImage2D(ctx.TEXTURE_2D, 0, ctx.RGBA, ctx.RGBA, ctx.UNSIGNED_BYTE, tc);
    };
    const tex = ctx.createTexture()!;
    ctx.bindTexture(ctx.TEXTURE_2D, tex);
    ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_MIN_FILTER, ctx.LINEAR);
    ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_MAG_FILTER, ctx.LINEAR);
    ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_WRAP_S, ctx.CLAMP_TO_EDGE);
    ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_WRAP_T, ctx.CLAMP_TO_EDGE);
    draw();
    document.fonts?.ready.then(() => {
      draw();
      render();
    });

    gl.current = {
      ctx,
      tex,
      u: Object.fromEntries(["uTime", "uRes", "uText", "uWarp", "uRip"].map((n) => [n, ctx.getUniformLocation(prog, n)])),
    };
    render();
    return () => {
      // free GPU objects but keep the context: a remount (Strict Mode, HMR) reuses this canvas
      gl.current = null;
      ctx.deleteTexture(tex);
      ctx.deleteBuffer(buf);
      ctx.deleteProgram(prog);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const render = () => {
    const g = gl.current;
    const c = canvas.current;
    if (!g || !c) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.round(c.clientWidth * dpr);
    const h = Math.round(c.clientHeight * dpr);
    if (c.width !== w || c.height !== h) {
      c.width = w;
      c.height = h;
    }
    const { ctx, u } = g;
    ctx.viewport(0, 0, w, h);
    ctx.uniform1f(u.uTime, time.current);
    ctx.uniform2f(u.uRes, w, h);
    ctx.uniform1f(u.uWarp, warp);
    ctx.uniform1i(u.uText, 0);
    ctx.uniform3fv(u.uRip, ripples.current);
    ctx.drawArrays(ctx.TRIANGLE_STRIP, 0, 4);
  };

  useEffect(() => {
    if (!playing) render();
  }, [warp, playing]); // eslint-disable-line react-hooks/exhaustive-deps

  let acc = 0;
  let frames = 0;
  useRaf((_, dt) => {
    time.current += dt;
    render();
    acc += dt;
    frames++;
    if (acc > 0.5) {
      if (fps.current) fps.current.textContent = String(Math.round(frames / acc));
      if (tRead.current) tRead.current.textContent = time.current.toFixed(1);
      acc = 0;
      frames = 0;
    }
  }, playing && inView);

  const drop = (e: React.PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    const i = rIndex.current % 8;
    ripples.current[i * 3] = (e.clientX - r.left) / r.width;
    ripples.current[i * 3 + 1] = 1 - (e.clientY - r.top) / r.height;
    ripples.current[i * 3 + 2] = time.current;
    rIndex.current++;
    // interference: too many ripples at once and the signal breaks up for a moment
    const now = performance.now();
    recent.current = [...recent.current.filter((t) => now - t < 700), now];
    if (recent.current.length >= 6) {
      recent.current = [];
      setGlitch((g) => g + 1);
    }
    if (!playing) render();
  };

  return (
    <div className="bg-[#05060a] text-[#9ad7ff]">
      <section
        ref={wrap}
        aria-labelledby="work-title"
        className="relative h-[100svh] min-h-[560px] cursor-crosshair overflow-hidden"
        onPointerDown={drop}
        onPointerMove={(e) => {
          if (e.buttons || Math.random() < 0.06) drop(e);
        }}
      >
        <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-hidden />
        {!melted ? <MeltIntro onDone={() => setMelted(true)} /> : null}
        {failed ? <p className="absolute inset-0 grid place-items-center font-display text-[18vw] text-[#ff6fd8]">SIGNAL</p> : null}
        <div className="label pointer-events-none absolute left-[var(--margin)] top-8 space-y-1">
          <p aria-hidden="true" className="text-[#ff6fd8]">Liquid Signal</p>
        </div>
        <div className="label pointer-events-none absolute right-[var(--margin)] top-8 space-y-1 text-right tabular-nums">
          <p>T+ <span ref={tRead}>3.0</span>s</p>
          <p><span ref={fps}>--</span> fps</p>
          <p>warp {warp.toFixed(2)}</p>
        </div>
        <div className="label absolute bottom-[var(--s-5)] left-[var(--margin)] text-[#9ad7ff]/60">Click or drag to drop ripples into the signal</div>
        <div className="absolute bottom-[var(--s-5)] right-[var(--margin)] flex flex-wrap items-center justify-end gap-4" onPointerDown={(e) => e.stopPropagation()}>
          <label className="label flex items-center gap-2">
            Warp
            <input type="range" min={0} max={0.6} step={0.01} value={warp} onChange={(e) => setWarp(+e.target.value)} className="accent-[#ff6fd8]" />
          </label>
          <PlayToggle playing={playing} onToggle={() => setPlaying((p) => !p)} label="signal" />
        </div>
      </section>
      <section className="shell grid-12 gap-y-8 py-[var(--s-9)] text-[#e8f6ff]">
        <h2 className="display col-span-12 text-[length:var(--step-4)] text-[#ff6fd8] md:col-span-6" style={{ ["--wdth" as string]: 140 }}>Radio you can see</h2>
        <div className="col-span-12 space-y-4 text-[1.02rem] leading-relaxed text-[#e8f6ff]/75 md:col-span-5 md:col-start-8">
          <p>A night ident for a fictional radio station. The fragment shader warps the domain of a noise field twice, then uses the result to push the word around like oil on water.</p>
          <p>The palette is held to two colours, ice and signal pink, so the liquid never becomes a generic gradient. Your clicks become ripples that decay over two seconds, as if you were tuning in.</p>
        </div>
      </section>
    </div>
  );
}

/** Liquid transition: the title card drips away (a gooey threshold filter merges the drips). */
function MeltIntro({ onDone }: { onDone: () => void }) {
  const COLS = 14;
  const done = useRef(onDone);
  done.current = onDone;
  useEffect(() => {
    const id = window.setTimeout(() => done.current(), 2600);
    return () => window.clearTimeout(id);
  }, []);
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-10">
      <svg className="absolute h-0 w-0">
        <filter id="goo">
          <feGaussianBlur in="SourceGraphic" stdDeviation="14" />
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10" />
        </filter>
      </svg>
      <div className="absolute inset-0 flex" style={{ filter: "url(#goo)" }}>
        {Array.from({ length: COLS }, (_, i) => (
          <div
            key={i}
            className="h-[120%] flex-1 rounded-b-full bg-[#05060a]"
            style={{ animation: `melt 1.5s cubic-bezier(0.55,0,0.3,1) ${600 + ((i * 7) % COLS) * 55}ms forwards`, marginLeft: -8, marginRight: -8 }}
          />
        ))}
      </div>
      <p className="absolute inset-0 grid place-items-center font-display text-[length:clamp(3rem,10vw,9rem)] font-black uppercase text-[#ff6fd8]" style={{ animation: "melt 1.4s cubic-bezier(0.55,0,0.3,1) 500ms forwards", fontVariationSettings: '"wdth" 140' }}>
        Signal
      </p>
    </div>
  );
}
