"use client";
import { useEffect, useRef } from "react";

const VERT = `
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

// Real-time obsidian liquid-metal shader (domain-warped fBM + normal-mapped Fresnel chrome)
const FRAG = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;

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

  // Subtle flowing liquid ripples radiating softly near cursor
  float md = length(uv - m);
  float ripple = sin(md * 14.0 - t * 1.4) * exp(-md * 2.4) * 0.09;
  return base + ripple;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res.xy) / min(u_res.x, u_res.y);
  vec2 m = (u_mouse - 0.5) * (u_res / min(u_res.x, u_res.y));
  float t = u_time;

  // Finite-difference surface normal for crisp liquid-metal reflections
  float eps = 0.008;
  float h = height(uv, t, m);
  float hx = height(uv + vec2(eps, 0.0), t, m);
  float hy = height(uv + vec2(0.0, eps), t, m);
  vec3 N = normalize(vec3((h - hx) / eps * 0.16, (h - hy) / eps * 0.16, 1.0));
  vec3 V = vec3(0.0, 0.0, 1.0);

  // Dual soft studio lights reflecting off dark liquid mercury
  vec3 L1 = normalize(vec3(0.65, 0.55, 0.52));
  vec3 L2 = normalize(vec3(-0.7, -0.35, 0.62));
  vec3 H1 = normalize(L1 + V);
  vec3 H2 = normalize(L2 + V);

  float spec1 = pow(max(dot(N, H1), 0.0), 46.0);
  float spec2 = pow(max(dot(N, H2), 0.0), 28.0);
  float diff = max(dot(N, L1), 0.0) * 0.22;
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.8);

  // Pure obsidian -> gunmetal -> liquid chrome ramp
  vec3 obsidian = vec3(0.032, 0.033, 0.038);
  vec3 gunmetal = vec3(0.115, 0.12, 0.138);
  vec3 silver = vec3(0.62, 0.65, 0.72);
  vec3 highlight = vec3(0.92, 0.94, 0.98);

  vec3 col = mix(obsidian, gunmetal, smoothstep(0.18, 0.85, h) + diff);
  col += silver * spec2 * 0.34;
  col += highlight * spec1 * 0.78;
  col += silver * fresnel * 0.26;

  // Keep left editorial headline side slightly deeper for crisp text contrast
  float leftShade = smoothstep(-0.9, 0.35, gl_FragCoord.x / u_res.x - 0.5);
  col *= mix(0.62, 1.0, leftShade);

  // Soft edge vignette
  float vig = smoothstep(1.35, 0.25, length(gl_FragCoord.xy / u_res.xy - 0.5));
  col *= mix(0.68, 1.0, vig);

  gl_FragColor = vec4(col, 1.0);
}
`;

export default function LiquidMetalBg() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "high-performance" });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;

    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const posLoc = gl.getAttribLocation(prog, "position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let mx = 0.65;
    let my = 0.5;
    let tx = mx;
    let ty = my;
    let raf = 0;
    let visible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25) * 0.85; // silky smooth on all GPUs
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const render = (now: number) => {
      cancelAnimationFrame(raf);
      mx += (tx - mx) * 0.05;
      my += (ty - my) * 0.05;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, reduce ? 12.0 : now * 0.001);
      gl.uniform2f(uMouse, mx, my);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (visible && !reduce) raf = requestAnimationFrame(render);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      tx = (e.clientX - r.left) / Math.max(1, r.width);
      ty = 1.0 - (e.clientY - r.top) / Math.max(1, r.height);
    };

    const ro = new ResizeObserver(() => {
      resize();
      render(performance.now());
    });
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) raf = requestAnimationFrame(render);
      else cancelAnimationFrame(raf);
    });

    resize();
    ro.observe(canvas);
    io.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    render(performance.now());

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
