"use client";
import { useEffect, useRef } from "react";

export type LiquidTheme = "obsidian" | "paper" | "warm" | "navy" | "deep";

const THEMES: Record<
  LiquidTheme,
  { base: [number, number, number]; mid: [number, number, number]; sheen: [number, number, number]; spec: [number, number, number]; specAmt: number; leftDim: number }
> = {
  obsidian: {
    base: [0.032, 0.033, 0.038],
    mid: [0.125, 0.13, 0.148],
    sheen: [0.64, 0.67, 0.74],
    spec: [0.95, 0.96, 1.0],
    specAmt: 0.76,
    leftDim: 0.62,
  },
  paper: {
    base: [0.855, 0.84, 0.805],
    mid: [0.952, 0.945, 0.922],
    sheen: [1.0, 0.995, 0.98],
    spec: [1.0, 1.0, 1.0],
    specAmt: 0.42,
    leftDim: 0.98,
  },
  warm: {
    base: [0.895, 0.882, 0.845],
    mid: [0.98, 0.976, 0.96],
    sheen: [1.0, 1.0, 0.99],
    spec: [1.0, 1.0, 1.0],
    specAmt: 0.36,
    leftDim: 0.98,
  },
  navy: {
    base: [0.045, 0.064, 0.108],
    mid: [0.115, 0.165, 0.275],
    sheen: [0.34, 0.48, 0.82],
    spec: [0.76, 0.84, 1.0],
    specAmt: 0.56,
    leftDim: 0.84,
  },
  deep: {
    base: [0.058, 0.086, 0.148],
    mid: [0.145, 0.212, 0.35],
    sheen: [0.42, 0.56, 0.9],
    spec: [0.82, 0.88, 1.0],
    specAmt: 0.52,
    leftDim: 0.86,
  },
};

const VERT = `
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAG = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;
uniform vec3 u_base;
uniform vec3 u_mid;
uniform vec3 u_sheen;
uniform vec3 u_spec;
uniform float u_specAmt;
uniform float u_leftDim;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.02;
    a *= 0.5;
  }
  return v;
}

float height(vec2 uv, float t, vec2 m) {
  vec2 q = vec2(
    fbm(uv * 2.1 + vec2(t * 0.07, -t * 0.04)),
    fbm(uv * 2.1 + vec2(-t * 0.05, t * 0.08) + vec2(5.2, 1.3))
  );
  vec2 r = vec2(
    fbm(uv * 2.4 + 1.8 * q + vec2(t * 0.05, 1.7)),
    fbm(uv * 2.4 + 1.8 * q + vec2(8.3, -t * 0.06))
  );
  float base = fbm(uv * 2.6 + 1.5 * r);
  float md = length(uv - m);
  float ripple = sin(md * 14.0 - t * 1.4) * exp(-md * 2.4) * 0.085;
  return base + ripple;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res.xy) / min(u_res.x, u_res.y);
  vec2 m = (u_mouse - 0.5) * (u_res / min(u_res.x, u_res.y));
  float t = u_time;

  float eps = 0.009;
  float h = height(uv, t, m);
  float hx = height(uv + vec2(eps, 0.0), t, m);
  float hy = height(uv + vec2(0.0, eps), t, m);
  vec3 N = normalize(vec3((h - hx) / eps * 0.16, (h - hy) / eps * 0.16, 1.0));
  vec3 V = vec3(0.0, 0.0, 1.0);

  vec3 L1 = normalize(vec3(0.65, 0.55, 0.52));
  vec3 L2 = normalize(vec3(-0.7, -0.35, 0.62));
  vec3 H1 = normalize(L1 + V);
  vec3 H2 = normalize(L2 + V);

  float spec1 = pow(max(dot(N, H1), 0.0), 42.0);
  float spec2 = pow(max(dot(N, H2), 0.0), 24.0);
  float diff = max(dot(N, L1), 0.0) * 0.24;
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.6);

  vec3 col = mix(u_base, u_mid, clamp(smoothstep(0.18, 0.85, h) + diff, 0.0, 1.0));
  col = mix(col, u_sheen, clamp(spec2 * 0.28 + fresnel * 0.22, 0.0, 0.65));
  col += u_spec * spec1 * u_specAmt;

  float leftShade = smoothstep(-0.9, 0.35, gl_FragCoord.x / u_res.x - 0.5);
  col *= mix(u_leftDim, 1.0, leftShade);

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export default function LiquidMetalBg({ theme = "obsidian" }: { theme?: LiquidTheme }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const tCfg = THEMES[theme];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let gl: WebGLRenderingContext | null = null;
    let prog: WebGLProgram | null = null;
    let buf: WebGLBuffer | null = null;
    let uRes: WebGLUniformLocation | null = null;
    let uTime: WebGLUniformLocation | null = null;
    let uMouse: WebGLUniformLocation | null = null;
    let raf = 0;
    let visible = false;
    let mx = 0.6;
    let my = 0.5;
    let tx = mx;
    let ty = my;

    const destroyGL = () => {
      cancelAnimationFrame(raf);
      if (gl) {
        if (buf) gl.deleteBuffer(buf);
        if (prog) gl.deleteProgram(prog);
      }
      gl = null;
      prog = null;
      buf = null;
    };

    const initGL = () => {
      if (gl) return true;
      const ctx = canvas.getContext("webgl", {
        alpha: false,
        antialias: false,
        preserveDrawingBuffer: true, // keep last crisp frame painted when pausing off-screen
        powerPreference: "high-performance",
      });
      if (!ctx) return false;
      gl = ctx;

      const compile = (type: number, src: string) => {
        const sh = ctx.createShader(type)!;
        ctx.shaderSource(sh, src);
        ctx.compileShader(sh);
        if (!ctx.getShaderParameter(sh, ctx.COMPILE_STATUS)) {
          ctx.deleteShader(sh);
          return null;
        }
        return sh;
      };
      const vs = compile(ctx.VERTEX_SHADER, VERT);
      const fs = compile(ctx.FRAGMENT_SHADER, FRAG);
      if (!vs || !fs) { destroyGL(); return false; }

      prog = ctx.createProgram()!;
      ctx.attachShader(prog, vs);
      ctx.attachShader(prog, fs);
      ctx.linkProgram(prog);
      ctx.deleteShader(vs);
      ctx.deleteShader(fs);
      if (!ctx.getProgramParameter(prog, ctx.LINK_STATUS)) { destroyGL(); return false; }

      ctx.useProgram(prog);
      buf = ctx.createBuffer();
      ctx.bindBuffer(ctx.ARRAY_BUFFER, buf);
      ctx.bufferData(ctx.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), ctx.STATIC_DRAW);
      const posLoc = ctx.getAttribLocation(prog, "position");
      ctx.enableVertexAttribArray(posLoc);
      ctx.vertexAttribPointer(posLoc, 2, ctx.FLOAT, false, 0, 0);

      uRes = ctx.getUniformLocation(prog, "u_res");
      uTime = ctx.getUniformLocation(prog, "u_time");
      uMouse = ctx.getUniformLocation(prog, "u_mouse");

      ctx.uniform3f(ctx.getUniformLocation(prog, "u_base"), ...tCfg.base);
      ctx.uniform3f(ctx.getUniformLocation(prog, "u_mid"), ...tCfg.mid);
      ctx.uniform3f(ctx.getUniformLocation(prog, "u_sheen"), ...tCfg.sheen);
      ctx.uniform3f(ctx.getUniformLocation(prog, "u_spec"), ...tCfg.spec);
      ctx.uniform1f(ctx.getUniformLocation(prog, "u_specAmt"), tCfg.specAmt);
      ctx.uniform1f(ctx.getUniformLocation(prog, "u_leftDim"), tCfg.leftDim);

      resize();
      return true;
    };

    const resize = () => {
      if (!gl) return;
      const scale = Math.min(window.devicePixelRatio || 1, 1.0) * 0.65;
      const w = Math.max(1, Math.floor(canvas.clientWidth * scale));
      const h = Math.max(1, Math.floor(canvas.clientHeight * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const draw = (now: number) => {
      if (!gl || !prog) return;
      cancelAnimationFrame(raf);
      mx += (tx - mx) * 0.05;
      my += (ty - my) * 0.05;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, reduce ? 12.0 : now * 0.001);
      gl.uniform2f(uMouse, mx, my);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (visible && !reduce) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      tx = (e.clientX - r.left) / Math.max(1, r.width);
      ty = 1.0 - (e.clientY - r.top) / Math.max(1, r.height);
    };

    // Keep WebGL context alive permanently — only pause/resume rAF off-screen (0% CPU, instant frame on scroll back!)
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          if (initGL()) draw(performance.now());
        } else {
          cancelAnimationFrame(raf);
        }
      },
      { rootMargin: "320px 0px" },
    );

    const ro = new ResizeObserver(() => {
      if (gl) { resize(); draw(performance.now()); }
    });

    const onContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(raf);
      gl = null;
      prog = null;
      buf = null;
    };
    const onContextRestored = () => {
      if (initGL()) draw(performance.now());
    };

    initGL();
    draw(performance.now());
    io.observe(canvas);
    ro.observe(canvas);
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      window.removeEventListener("pointermove", onMove);
      destroyGL();
    };
  }, [theme]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
