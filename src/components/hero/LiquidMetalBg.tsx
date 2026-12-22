"use client";
import { useEffect, useRef } from "react";

export type LiquidTheme = "obsidian" | "paper" | "warm" | "navy" | "deep";

const THEME_INDEX: Record<LiquidTheme, number> = {
  obsidian: 0,
  paper: 1,
  warm: 2,
  navy: 3,
  deep: 4,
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
uniform float u_scroll;
uniform vec2 u_mouse;
uniform float u_count;
// x = bottomPx (GL coords), y = topPx (GL coords), z = themeIndex (0..4)
uniform vec3 u_bands[12];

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
    fbm(uv * 2.1 + vec2(t * 0.06, -t * 0.035)),
    fbm(uv * 2.1 + vec2(-t * 0.045, t * 0.065) + vec2(5.2, 1.3))
  );
  vec2 r = vec2(
    fbm(uv * 2.4 + 1.8 * q + vec2(t * 0.045, 1.7)),
    fbm(uv * 2.4 + 1.8 * q + vec2(8.3, -t * 0.055))
  );
  float base = fbm(uv * 2.6 + 1.5 * r);
  float md = length(uv - m);
  float ripple = sin(md * 14.0 - t * 1.4) * exp(-md * 2.4) * 0.08;
  return base + ripple;
}

void shadeTheme(
  float idx,
  out vec3 baseCol,
  out vec3 midCol,
  out vec3 sheenCol,
  out vec3 specCol,
  out float specAmt,
  out float leftDim
) {
  // Default: obsidian (0)
  baseCol = vec3(0.032, 0.033, 0.038);
  midCol = vec3(0.125, 0.13, 0.148);
  sheenCol = vec3(0.64, 0.67, 0.74);
  specCol = vec3(0.95, 0.96, 1.0);
  specAmt = 0.76;
  leftDim = 0.62;

  if (idx > 0.5 && idx < 1.5) {
    // paper (1)
    baseCol = vec3(0.855, 0.84, 0.805);
    midCol = vec3(0.952, 0.945, 0.922);
    sheenCol = vec3(1.0, 0.995, 0.98);
    specCol = vec3(1.0, 1.0, 1.0);
    specAmt = 0.42;
    leftDim = 0.98;
  } else if (idx >= 1.5 && idx < 2.5) {
    // warm (2)
    baseCol = vec3(0.895, 0.882, 0.845);
    midCol = vec3(0.98, 0.976, 0.96);
    sheenCol = vec3(1.0, 1.0, 0.99);
    specCol = vec3(1.0, 1.0, 1.0);
    specAmt = 0.36;
    leftDim = 0.98;
  } else if (idx >= 2.5 && idx < 3.5) {
    // navy (3)
    baseCol = vec3(0.045, 0.064, 0.108);
    midCol = vec3(0.115, 0.165, 0.275);
    sheenCol = vec3(0.34, 0.48, 0.82);
    specCol = vec3(0.76, 0.84, 1.0);
    specAmt = 0.56;
    leftDim = 0.84;
  } else if (idx >= 3.5) {
    // deep (4)
    baseCol = vec3(0.058, 0.086, 0.148);
    midCol = vec3(0.145, 0.212, 0.35);
    sheenCol = vec3(0.42, 0.56, 0.9);
    specCol = vec3(0.82, 0.88, 1.0);
    specAmt = 0.52;
    leftDim = 0.86;
  }
}

void main() {
  float minDim = min(u_res.x, u_res.y);
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res.xy) / minDim;
  // Subtle scroll parallax so the liquid glides organically across panels
  vec2 flowUv = uv + vec2(0.0, -u_scroll * 0.32);
  vec2 m = (u_mouse - 0.5) * (u_res / minDim) + vec2(0.0, -u_scroll * 0.32);
  float t = u_time;

  float eps = 0.009;
  float h = height(flowUv, t, m);
  float hx = height(flowUv + vec2(eps, 0.0), t, m);
  float hy = height(flowUv + vec2(0.0, eps), t, m);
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

  // Pick the exact theme index for the section owning gl_FragCoord.y
  float py = gl_FragCoord.y;
  float themeIdx = 3.0; // navy fallback matches page background
  for (int i = 0; i < 12; i++) {
    if (float(i) < u_count) {
      if (py >= u_bands[i].x && py <= u_bands[i].y) {
        themeIdx = u_bands[i].z;
      }
    }
  }

  vec3 baseCol, midCol, sheenCol, specCol;
  float specAmt, leftDim;
  shadeTheme(themeIdx, baseCol, midCol, sheenCol, specCol, specAmt, leftDim);

  vec3 col = mix(baseCol, midCol, clamp(smoothstep(0.18, 0.85, h) + diff, 0.0, 1.0));
  col = mix(col, sheenCol, clamp(spec2 * 0.28 + fresnel * 0.22, 0.0, 0.65));
  col += specCol * spec1 * specAmt;

  float leftShade = smoothstep(-0.9, 0.35, gl_FragCoord.x / u_res.x - 0.5);
  col *= mix(leftDim, 1.0, leftShade);

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export default function LiquidMetalBg() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;

    let gl: WebGLRenderingContext | null = null;
    let prog: WebGLProgram | null = null;
    let buf: WebGLBuffer | null = null;
    let uRes: WebGLUniformLocation | null = null;
    let uTime: WebGLUniformLocation | null = null;
    let uScroll: WebGLUniformLocation | null = null;
    let uMouse: WebGLUniformLocation | null = null;
    let uCount: WebGLUniformLocation | null = null;
    let uBands: WebGLUniformLocation | null = null;
    let raf = 0;
    let mx = 0.6;
    let my = 0.5;
    let tx = mx;
    let ty = my;
    let bandData = new Float32Array(12 * 3);
    let ready = false;

    const setReady = (val: boolean) => {
      ready = val;
      if (val) {
        root.dataset.liquidReady = "true";
        canvas.style.opacity = "1";
      } else {
        delete root.dataset.liquidReady;
        canvas.style.opacity = "0";
      }
    };

    const destroyGL = () => {
      cancelAnimationFrame(raf);
      setReady(false);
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
        alpha: true,
        antialias: false,
        preserveDrawingBuffer: false,
        powerPreference: "high-performance",
      });
      if (!ctx) return false;
      gl = ctx;

      const compile = (type: number, src: string) => {
        const sh = ctx.createShader(type);
        if (!sh) return null;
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
      if (!vs || !fs) {
        destroyGL();
        return false;
      }

      prog = ctx.createProgram();
      if (!prog) {
        destroyGL();
        return false;
      }
      ctx.attachShader(prog, vs);
      ctx.attachShader(prog, fs);
      ctx.linkProgram(prog);
      ctx.deleteShader(vs);
      ctx.deleteShader(fs);
      if (!ctx.getProgramParameter(prog, ctx.LINK_STATUS)) {
        destroyGL();
        return false;
      }

      ctx.useProgram(prog);
      buf = ctx.createBuffer();
      ctx.bindBuffer(ctx.ARRAY_BUFFER, buf);
      ctx.bufferData(
        ctx.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
        ctx.STATIC_DRAW,
      );
      const posLoc = ctx.getAttribLocation(prog, "position");
      ctx.enableVertexAttribArray(posLoc);
      ctx.vertexAttribPointer(posLoc, 2, ctx.FLOAT, false, 0, 0);

      uRes = ctx.getUniformLocation(prog, "u_res");
      uTime = ctx.getUniformLocation(prog, "u_time");
      uScroll = ctx.getUniformLocation(prog, "u_scroll");
      uMouse = ctx.getUniformLocation(prog, "u_mouse");
      uCount = ctx.getUniformLocation(prog, "u_count");
      uBands = ctx.getUniformLocation(prog, "u_bands");

      resize();
      return true;
    };

    const resize = () => {
      if (!gl) return;
      const scale = Math.min(window.devicePixelRatio || 1, 1.0) * 0.65;
      const w = Math.max(1, Math.floor(window.innerWidth * scale));
      const h = Math.max(1, Math.floor(window.innerHeight * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const updateBands = () => {
      const vh = Math.max(1, window.innerHeight);
      const scaleY = canvas.height / vh;
      const sections = document.querySelectorAll<HTMLElement>("[data-liquid-theme]");
      let count = 0;
      for (let i = 0; i < sections.length && count < 12; i++) {
        const el = sections[i];
        const r = el.getBoundingClientRect();
        if (r.bottom < -2 || r.top > vh + 2) continue;
        const themeName = (el.dataset.liquidTheme || "navy") as LiquidTheme;
        const idx = THEME_INDEX[themeName] ?? 3;
        const bottomPx = (vh - r.bottom) * scaleY;
        const topPx = (vh - r.top) * scaleY;
        const o = count * 3;
        bandData[o] = bottomPx;
        bandData[o + 1] = topPx;
        bandData[o + 2] = idx;
        count++;
      }
      return count;
    };

    const draw = (now: number) => {
      if (!gl || !prog || gl.isContextLost()) {
        if (ready) setReady(false);
        return;
      }
      resize();
      mx += (tx - mx) * 0.055;
      my += (ty - my) * 0.055;
      const minDim = Math.max(1, Math.min(window.innerWidth, window.innerHeight));
      const count = updateBands();

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, reduce ? 12.0 : now * 0.001);
      gl.uniform1f(uScroll, window.scrollY / minDim);
      gl.uniform2f(uMouse, mx, my);
      gl.uniform1f(uCount, count);
      gl.uniform3fv(uBands, bandData);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (!ready) setReady(true);
      if (!reduce && !document.hidden) {
        raf = requestAnimationFrame(draw);
      }
    };

    const scheduleDraw = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && gl && !gl.isContextLost()) {
        raf = requestAnimationFrame(draw);
      }
    };

    const onMove = (e: PointerEvent) => {
      tx = e.clientX / Math.max(1, window.innerWidth);
      ty = 1.0 - e.clientY / Math.max(1, window.innerHeight);
    };

    const onResize = () => {
      resize();
      if (reduce) draw(performance.now());
      else scheduleDraw();
    };

    const onScroll = () => {
      if (reduce) draw(performance.now());
    };

    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else scheduleDraw();
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(raf);
      setReady(false);
      gl = null;
      prog = null;
      buf = null;
    };

    const onContextRestored = () => {
      if (initGL()) draw(performance.now());
    };

    if (initGL()) {
      draw(performance.now());
    } else {
      setReady(false);
    }

    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      destroyGL();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      style={{ opacity: 0 }}
    />
  );
}
