"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import {
  categoryMeta,
  edgeKey,
  findShortestPath,
  getModeNodes,
  getNeighbors,
  networkModes,
  neuralEdges,
  neuralNodes,
  nodeMap,
  type NetworkMode,
} from "@/data/neuralBrain";
import BrainPanel from "./BrainPanel";

// Smooth anatomical human brain hemisphere surface with organic gyri & sulci
function brainSurface(d: THREE.Vector3, side: number) {
  const { x, y, z } = d;
  const w1 = Math.sin(y * 5.2 + Math.sin(z * 4.1) * 1.9);
  const w2 = Math.sin(z * 5.6 + Math.sin(x * 5.4 + y * 3.1) * 1.55);
  const w3 = Math.cos(x * 8.5 - y * 4.2 + z * 4.8);
  const foldRaw =
    Math.sin(x * 7.2 + w1 * 2.1) * 0.44 +
    Math.sin(y * 8.1 + w2 * 2.3) * 0.41 +
    w3 * 0.15;
  const fold = 1 - Math.min(1, Math.abs(foldRaw));
  const ridge = Math.pow(fold, 1.45);
  const s = 0.89 + ridge * 0.135;

  // Classic lateral elongation (frontal +Z, occipital -Z) & slight Sylvian curve
  const p = new THREE.Vector3(
    x * s * 0.96,
    y * s * (y < 0 ? 0.78 : 1.12),
    z * s * 1.52,
  );
  // Subtle temporal lobe fullness forward-bottom
  if (y < 0.05 && y > -0.65 && z > -0.25 && z < 0.7) {
    const t = Math.exp(-Math.pow((z - 0.25) / 0.45, 2) - Math.pow((y + 0.3) / 0.35, 2));
    p.x += side * t * 0.11;
    p.y -= t * 0.06;
  }
  // Flatten medial fissure wall
  if (p.x * side < 0) p.x *= 0.11;
  p.x += side * 0.095;
  // Gently tuck underside of frontal lobe
  if (p.y < -0.22 && p.z > -0.25) {
    p.y = -0.22 + (p.y + 0.22) * 0.62;
  }
  return { p, fold: ridge };
}

function easeInOutCubic(x: number) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}
function clamp01(x: number) {
  return Math.max(0, Math.min(1, x));
}
function smoothstep(a: number, b: number, x: number) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

// Radial soft amber glow texture (pure canvas, zero network requests)
function createGlowTexture(inner: string, mid: string) {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
    g.addColorStop(0, inner);
    g.addColorStop(0.28, mid);
    g.addColorStop(0.68, "rgba(106, 156, 255, 0.08)");
    g.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

// Deterministic pseudo-random for particle stagger
function hash(i: number) {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

// Precompute brain surface & network coordinates for all 23 nodes
const nodeBrainPositions = neuralNodes.map((n) => {
  const [dx, dy, dz] = n.brainDir;
  const side = dx >= 0 ? 1 : -1;
  const dir = new THREE.Vector3(dx, dy, dz).normalize();
  return brainSurface(dir, side).p.multiplyScalar(1.045);
});
const nodeNetPositions = neuralNodes.map((n) => new THREE.Vector3(...n.netPos));
const nodeIdxMap = new Map(neuralNodes.map((n, i) => [n.id, i]));

// Custom GLSL shaders for the sculpted obsidian-and-amber brain shell
const BRAIN_VERT = /* glsl */ `
  attribute float aFold;
  varying float vFold;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying vec3 vPos;
  uniform float uTime;
  uniform float uMorph;
  uniform float uHover;

  void main() {
    vFold = aFold;
    // Gentle breathing + expansion right as the brain opens
    float breathe = sin(uTime * 1.15 + position.y * 1.8) * 0.012 * (1.0 - uMorph);
    float burst = smoothstep(0.0, 0.55, uMorph) * 0.14;
    vec3 displaced = position * (1.0 + breathe + burst + uHover * 0.018);

    vec4 wp = modelMatrix * vec4(displaced, 1.0);
    vPos = displaced;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const BRAIN_FRAG = /* glsl */ `
  varying float vFold;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying vec3 vPos;
  uniform float uTime;
  uniform float uMorph;
  uniform float uHover;

  vec3 brainPalette(float t) {
    vec3 c0 = vec3(0.212, 0.851, 0.816); // #36d9d0 cyan
    vec3 c1 = vec3(0.416, 0.612, 1.000); // #6a9cff blue
    vec3 c2 = vec3(0.651, 0.545, 1.000); // #a68bff violet
    vec3 c3 = vec3(0.941, 0.427, 0.773); // #f06dc5 magenta
    vec3 c4 = vec3(1.000, 0.608, 0.376); // #ff9b60 coral
    float s = clamp(t, 0.0, 0.999) * 4.0;
    if (s < 1.0) return mix(c0, c1, s);
    if (s < 2.0) return mix(c1, c2, s - 1.0);
    if (s < 3.0) return mix(c2, c3, s - 2.0);
    return mix(c3, c4, s - 3.0);
  }

  void main() {
    vec3 N = normalize(vNormalW);
    vec3 V = normalize(vViewDir);
    float ndv = max(dot(N, V), 0.0);
    float fresnel = pow(1.0 - ndv, 2.3);

    // Sculptural 3/4 studio lighting matching slide 5 silhouette
    vec3 L1 = normalize(vec3(0.55, 0.85, 0.72));
    vec3 L2 = normalize(vec3(-0.75, -0.3, 0.5));
    float diff1 = max(dot(N, L1), 0.0);
    float diff2 = max(dot(N, L2), 0.0);
    vec3 H = normalize(L1 + V);
    float spec = pow(max(dot(N, H), 0.0), 30.0);

    float sulcus = clamp(1.0 - vFold, 0.0, 1.0);
    float crease = pow(sulcus, 1.85);

    // Original rainbow spectrum along anterior-posterior axis
    float gradT = clamp((vPos.z + 1.55) / 3.1, 0.0, 1.0);
    vec3 spectrum = brainPalette(gradT);

    // Slow sweeping luminous pulse across folds
    float wavePos = sin(uTime * 0.75 + vPos.z * 2.4 + vPos.y * 1.9);
    float wave = smoothstep(0.55, 1.0, wavePos);
    float surge = smoothstep(0.02, 0.36, uMorph) * (1.0 - smoothstep(0.52, 0.82, uMorph));

    vec3 deepObsidian = vec3(0.035, 0.038, 0.055);
    vec3 baseCol = mix(deepObsidian, spectrum * 0.78, vFold * (0.28 + diff1 * 0.62) + diff2 * 0.16);
    baseCol += mix(spectrum, vec3(0.96, 0.96, 1.0), 0.55) * spec * (0.22 + vFold * 0.28);
    // Crisp glowing Fresnel rim silhouette like slide 5
    baseCol += spectrum * fresnel * (0.85 + uHover * 0.4 + surge * 0.75);

    // Glowing sulci creases pulsing gently from within
    float glowAmt = (0.34 + 0.48 * wave + uHover * 0.34 + surge * 1.2);
    baseCol += mix(spectrum, vec3(1.0), 0.22 + surge * 0.28) * crease * glowAmt;

    // Fade cleanly out as shared-geometry particles carry the silhouette outward
    float fadeOut = 1.0 - smoothstep(0.24, 0.74, uMorph);
    float alpha = clamp((0.88 + fresnel * 0.12) * fadeOut, 0.0, 1.0);
    if (alpha < 0.005) discard;

    gl_FragColor = vec4(baseCol, alpha);
  }
`;

// Shared-geometry morphing particle cloud (brain surface -> shimmering network halo)
const CLOUD_VERT = /* glsl */ `
  attribute vec3 aTarget;
  attribute float aSeed;
  attribute float aFold;
  varying float vAlpha;
  varying float vHeat;
  varying float vGrad;
  uniform float uTime;
  uniform float uMorph;
  uniform float uPixelRatio;

  void main() {
    float delay = aSeed * 0.24;
    float localT = clamp((uMorph - delay) / (1.0 - 0.24), 0.0, 1.0);
    float ease = localT * localT * (3.0 - 2.0 * localT);

    // Subtle organic swirl mid-flight
    float arc = sin(ease * 3.14159265) * 0.22;
    vec3 drift = vec3(
      sin(uTime * 0.55 + aSeed * 25.0) * 0.035,
      cos(uTime * 0.48 + aSeed * 19.0) * 0.035,
      sin(uTime * 0.62 + aSeed * 31.0) * 0.035
    ) * (0.25 + ease * 0.9);

    vec3 pos = mix(position, aTarget, ease) + normalize(position + vec3(0.001)) * arc + drift;
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float baseSize = mix(2.1, 2.8, aSeed) + (1.0 - aFold) * 1.1;
    float midPulse = 1.0 + sin(ease * 3.14159265) * 0.7;
    gl_PointSize = clamp(baseSize * midPulse * uPixelRatio * (5.2 / -mvPos.z), 1.0, 10.0);

    float twinkle = 0.72 + 0.28 * sin(uTime * 1.8 + aSeed * 40.0);
    vGrad = clamp((position.z + 1.55) / 3.1, 0.0, 1.0);
    vHeat = clamp(0.3 + (1.0 - aFold) * 0.55 + sin(ease * 3.14159265) * 0.45, 0.0, 1.0);
    vAlpha = mix(0.28 + (1.0 - aFold) * 0.25, 0.26, ease) * twinkle;
  }
`;

const CLOUD_FRAG = /* glsl */ `
  varying float vAlpha;
  varying float vHeat;
  varying float vGrad;

  vec3 cloudPalette(float t) {
    vec3 c0 = vec3(0.212, 0.851, 0.816);
    vec3 c1 = vec3(0.416, 0.612, 1.000);
    vec3 c2 = vec3(0.651, 0.545, 1.000);
    vec3 c3 = vec3(0.941, 0.427, 0.773);
    vec3 c4 = vec3(1.000, 0.608, 0.376);
    float s = clamp(t, 0.0, 0.999) * 4.0;
    if (s < 1.0) return mix(c0, c1, s);
    if (s < 2.0) return mix(c1, c2, s - 1.0);
    if (s < 3.0) return mix(c2, c3, s - 2.0);
    return mix(c3, c4, s - 3.0);
  }

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float falloff = pow(1.0 - d * 2.0, 1.7);
    vec3 col = mix(cloudPalette(vGrad), vec3(0.98, 0.98, 1.0), smoothstep(0.7, 1.0, vHeat) * 0.55);
    gl_FragColor = vec4(col, vAlpha * falloff);
  }
`;

// Non-WebGL warm amber anatomical fallback
function StaticBrainFallback({
  onSelect,
  selectedId,
}: {
  onSelect: (id: string) => void;
  selectedId: string | null;
}) {
  return (
    <div className="flex flex-col items-center gap-4 border border-[#3c3024] bg-[#0e0b09] p-6 text-[#f2efe8]">
      <svg viewBox="0 0 320 220" className="h-44 w-full max-w-xs" aria-hidden="true">
        <path
          d="M52 126 C40 94, 54 52, 92 34 C128 18, 186 16, 224 38 C262 60, 278 100, 260 134 C246 160, 218 168, 190 166 C168 178, 128 184, 96 172 C72 162, 58 144, 52 126 Z"
          fill="#151520"
          stroke="#a68bff"
          strokeWidth="1.5"
        />
        <g stroke="#36d9d0" strokeOpacity="0.5" strokeWidth="1" fill="none">
          <path d="M84 118 Q132 106, 178 96 T232 102" />
          <path d="M98 76 Q142 66, 188 74" />
          <path d="M114 148 Q162 142, 210 144" />
          <path d="M160 28 C154 64, 152 84, 148 104" />
        </g>
        <circle cx="156" cy="96" r="4" fill="#ff9b60" />
        <circle cx="116" cy="86" r="3" fill="#36d9d0" />
        <circle cx="198" cy="112" r="3" fill="#f06dc5" />
      </svg>
      <p className="mono text-[10px] uppercase tracking-[0.18em] text-[#bdb9b0]">
        Interactive 3D view unavailable · Select a node below
      </p>
      <div className="flex flex-wrap justify-center gap-1.5">
        {neuralNodes.map((n) => (
          <button
            key={n.id}
            type="button"
            onClick={() => onSelect(n.id)}
            className={`mono border px-2.5 py-1 text-[9px] uppercase tracking-[0.12em] ${
              selectedId === n.id
                ? "border-[#a68bff] bg-[#a68bff]/15 text-white"
                : "border-white/15 text-[#c8c4bc] hover:border-white/45"
            }`}
          >
            {n.shortLabel || n.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Brain({ className = "" }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const tagRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [isNetwork, setIsNetwork] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mode, setMode] = useState<NetworkMode>("all");
  const [search, setSearch] = useState("");
  const [zoom, setZoom] = useState(1);
  const [webglFallback, setWebglFallback] = useState(false);
  const [resetNonce, setResetNonce] = useState(0);
  const [traceOpen, setTraceOpen] = useState(false);
  const [traceFrom, setTraceFrom] = useState("erpica");
  const [traceTo, setTraceTo] = useState("mongodb");

  const activeTrace = useMemo(() => {
    if (!isNetwork || !traceOpen) return null;
    return findShortestPath(traceFrom, traceTo);
  }, [isNetwork, traceOpen, traceFrom, traceTo]);

  const searchMatches = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return null;
    const ids = new Set<string>();
    for (const n of neuralNodes) {
      if (
        n.name.toLowerCase().includes(q) ||
        n.category.toLowerCase().includes(q) ||
        (n.shortLabel?.toLowerCase().includes(q) ?? false)
      ) {
        ids.add(n.id);
      }
    }
    return ids;
  }, [search]);

  const lit = useMemo(() => {
    if (!isNetwork) return undefined;
    if (activeTrace) return activeTrace.nodeSet;
    const focus = hoveredId ?? selectedId;
    if (focus) return getNeighbors(focus);
    if (searchMatches) return searchMatches;
    return getModeNodes(mode);
  }, [isNetwork, activeTrace, hoveredId, selectedId, mode, searchMatches]);

  const activeNodeId = activeTrace ? null : hoveredId ?? selectedId;

  const stateRef = useRef({
    isNetwork,
    lit,
    activeNodeId,
    traceEdges: null as Map<string, string> | null,
    zoom,
    resetNonce: 0,
    focusTarget: null as THREE.Vector3 | null,
    pulseBoostAt: 0,
    redraw: () => {},
    returnToBrain: () => {},
  });
  stateRef.current.isNetwork = isNetwork;
  stateRef.current.lit = lit;
  stateRef.current.activeNodeId = activeNodeId;
  stateRef.current.traceEdges = activeTrace?.directedEdges ?? null;
  stateRef.current.zoom = zoom;

  useEffect(() => {
    if (selectedId) {
      const idx = nodeIdxMap.get(selectedId);
      stateRef.current.focusTarget = idx !== undefined ? nodeNetPositions[idx] : null;
      stateRef.current.pulseBoostAt = performance.now();
    } else if (activeTrace) {
      stateRef.current.focusTarget = null;
      stateRef.current.pulseBoostAt = performance.now();
    } else {
      stateRef.current.focusTarget = null;
    }
    stateRef.current.redraw();
  }, [isNetwork, lit, selectedId, activeTrace, zoom, hoveredId, resetNonce]);

  useEffect(() => {
    const el = host.current;
    if (!el || webglFallback) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      setWebglFallback(true);
      return;
    }

    const isMobile = window.innerWidth < 640;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75);
    renderer.setPixelRatio(pixelRatio);
    renderer.domElement.style.touchAction = "pan-y";
    renderer.domElement.style.display = "block";
    el.prepend(renderer.domElement);

    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(36, 1, 0.1, 60);
    const root = new THREE.Group();
    scene.add(root);

    // ── 1. Sculpted Obsidian & Amber Brain Mesh ─────────────────────────────
    const brainUniforms = {
      uTime: { value: 0 },
      uMorph: { value: 0 },
      uHover: { value: 0 },
    };
    const brainMat = new THREE.ShaderMaterial({
      vertexShader: BRAIN_VERT,
      fragmentShader: BRAIN_FRAG,
      uniforms: brainUniforms,
      transparent: true,
      depthWrite: true,
    });

    const cloudPositions: number[] = [];
    const cloudTargets: number[] = [];
    const cloudSeeds: number[] = [];
    const cloudFolds: number[] = [];

    const addBrainGeo = (geo: THREE.BufferGeometry, folds: number[], sampleStep: number) => {
      geo.setAttribute("aFold", new THREE.Float32BufferAttribute(folds, 1));
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, brainMat);
      root.add(mesh);

      const p = geo.attributes.position;
      for (let i = 0; i < p.count; i += sampleStep) {
        const px = p.getX(i);
        const py = p.getY(i);
        const pz = p.getZ(i);
        cloudPositions.push(px, py, pz);
        const seed = hash(cloudSeeds.length + i * 0.37);
        // Morph outward into a refined ambient orbital shell around the network
        const dir = new THREE.Vector3(px, py, pz).normalize();
        const radius = 1.85 + seed * 1.15;
        cloudTargets.push(dir.x * radius * 1.18, dir.y * radius * 0.92, dir.z * radius * 0.95);
        cloudSeeds.push(seed);
        cloudFolds.push(folds[i] ?? 0.5);
      }
    };

    const hSegW = isMobile ? 76 : 124;
    const hSegH = isMobile ? 58 : 96;
    const hemiStep = isMobile ? 18 : 14;
    const v = new THREE.Vector3();

    for (const side of [-1, 1]) {
      const geo = new THREE.SphereGeometry(1, hSegW, hSegH);
      const p = geo.attributes.position;
      const folds: number[] = [];
      for (let i = 0; i < p.count; i++) {
        const s = brainSurface(v.fromBufferAttribute(p, i).normalize(), side);
        p.setXYZ(i, s.p.x, s.p.y, s.p.z);
        folds.push(s.fold);
      }
      addBrainGeo(geo, folds, hemiStep);

      // Cerebellum with delicate horizontal folia
      const cb = new THREE.SphereGeometry(1, isMobile ? 32 : 48, isMobile ? 24 : 36);
      const q = cb.attributes.position;
      const cbFolds: number[] = [];
      for (let i = 0; i < q.count; i++) {
        v.fromBufferAttribute(q, i);
        const stripe = 1 - Math.abs(Math.sin(v.y * 20));
        v.multiplyScalar(0.95 + stripe * 0.05);
        q.setXYZ(i, v.x * 0.44 + side * 0.35, v.y * 0.33 - 0.72, v.z * 0.48 - 0.86);
        cbFolds.push(stripe * 0.85);
      }
      addBrainGeo(cb, cbFolds, isMobile ? 24 : 18);
    }

    // Subtle brainstem
    const stem = new THREE.CylinderGeometry(0.19, 0.115, 0.82, 20, 8);
    stem.rotateX(0.35);
    stem.translate(0, -1.03, -0.34);
    addBrainGeo(stem, Array(stem.attributes.position.count).fill(0.55), 14);

    // ── 2. Shared-Geometry Morph Particle Cloud ─────────────────────────────
    const cloudGeo = new THREE.BufferGeometry();
    cloudGeo.setAttribute("position", new THREE.Float32BufferAttribute(cloudPositions, 3));
    cloudGeo.setAttribute("aTarget", new THREE.Float32BufferAttribute(cloudTargets, 3));
    cloudGeo.setAttribute("aSeed", new THREE.Float32BufferAttribute(cloudSeeds, 1));
    cloudGeo.setAttribute("aFold", new THREE.Float32BufferAttribute(cloudFolds, 1));
    const cloudUniforms = {
      uTime: { value: 0 },
      uMorph: { value: 0 },
      uPixelRatio: { value: pixelRatio },
    };
    const cloudMat = new THREE.ShaderMaterial({
      vertexShader: CLOUD_VERT,
      fragmentShader: CLOUD_FRAG,
      uniforms: cloudUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const cloudPoints = new THREE.Points(cloudGeo, cloudMat);
    root.add(cloudPoints);

    // ── 3. Delicate Surface Cortical Filaments ──────────────────────────────
    const filamentLines: THREE.Line[] = [];
    const filamentSeeds = [0.2, 0.48, -0.25, -0.52, 0.08, -0.05];
    for (const side of [-1, 1]) {
      for (let f = 0; f < filamentSeeds.length; f++) {
        const pts: THREE.Vector3[] = [];
        const baseY = filamentSeeds[f];
        for (let k = 0; k <= 34; k++) {
          const z = -0.82 + (k / 34) * 1.64;
          const y = baseY + Math.sin(z * 5.2 + f * 1.4) * 0.14;
          const x = Math.sqrt(Math.max(0.08, 1 - Math.min(0.92, z * z * 0.8 + y * y * 0.85)));
          const s = brainSurface(new THREE.Vector3(side * x, y, z).normalize(), side);
          pts.push(s.p.multiplyScalar(1.018));
        }
        const fGeo = new THREE.BufferGeometry().setFromPoints(pts);
        const fMat = new THREE.LineBasicMaterial({
          color: ["#36d9d0", "#6a9cff", "#a68bff", "#f06dc5", "#ff9b60"][f % 5],
          transparent: true,
          opacity: 0.24,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const line = new THREE.Line(fGeo, fMat);
        root.add(line);
        filamentLines.push(line);
      }
    }

    // ── 4. Internal Core Light Sprite (original spectrum) ────────────────────
    const coreTex = createGlowTexture("rgba(244, 245, 247, 0.8)", "rgba(166, 139, 255, 0.32)");
    const coreSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: coreTex,
        transparent: true,
        opacity: 0.28,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    coreSprite.scale.set(2.4, 2.1, 1);
    root.add(coreSprite);

    // ── 5. Realistic Multipolar / Pyramidal Cortical Neurons ───────────────
    // Deformed organic soma + glowing nucleus + recursive 3-level dendritic arbor + synaptic spine boutons
    const nodeGlowTex = createGlowTexture("rgba(255, 255, 255, 0.98)", "rgba(255, 255, 255, 0.45)");
    const primaryDendrites = isMobile ? 4 : 6;
    const nodeEntries = neuralNodes.map((n, i) => {
      const catColor = new THREE.Color(categoryMeta[n.category].color);
      const tipColor = catColor.clone().lerp(new THREE.Color("#ffffff"), 0.52);
      const group = new THREE.Group();

      // Inner bright glowing nucleus
      const baseR = n.important ? 0.056 : 0.04;
      const nucleusMat = new THREE.MeshBasicMaterial({
        color: "#ffffff",
        transparent: true,
        opacity: 0.94,
      });
      const nucleus = new THREE.Mesh(new THREE.SphereGeometry(baseR * 0.46, 14, 14), nucleusMat);

      // Asymmetrical sculpted pyramidal / multipolar soma cell body
      const somaGeo = new THREE.SphereGeometry(baseR, isMobile ? 14 : 22, isMobile ? 12 : 18);
      const sp = somaGeo.attributes.position;
      const sv = new THREE.Vector3();
      // Pull directions for natural teardrop / stellate lobes
      const lobeDirs = Array.from({ length: 4 }, (_, k) => {
        const a = hash(i * 19.1 + k * 7.3) * Math.PI * 2;
        const cz = hash(i * 31.7 + k * 5.9) * 2 - 1;
        const sz = Math.sqrt(Math.max(0, 1 - cz * cz));
        return new THREE.Vector3(Math.cos(a) * sz, cz, Math.sin(a) * sz);
      });
      for (let vi = 0; vi < sp.count; vi++) {
        sv.fromBufferAttribute(sp, vi);
        const dir = sv.clone().normalize();
        let stretch = 0.88;
        for (const ld of lobeDirs) {
          const d = Math.max(0, dir.dot(ld));
          stretch += Math.pow(d, 4) * 0.34;
        }
        // Slight apical elongation like a cortical pyramidal neuron
        sp.setXYZ(vi, sv.x * stretch, sv.y * (stretch + (dir.y > 0 ? dir.y * 0.22 : 0)), sv.z * stretch);
      }
      somaGeo.computeVertexNormals();

      const sphereMat = new THREE.MeshBasicMaterial({
        color: catColor,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const sphere = new THREE.Mesh(somaGeo, sphereMat);

      // Soft membrane radiance halo
      const haloMat = new THREE.SpriteMaterial({
        map: nodeGlowTex,
        color: catColor,
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const halo = new THREE.Sprite(haloMat);
      halo.scale.setScalar(n.important ? 0.42 : 0.3);

      // Recursive 3-level organic dendritic arbor (primary -> secondary -> tertiary)
      const dendriteVerts: number[] = [];
      const dendriteCols: number[] = [];
      const spineVerts: number[] = [];
      const spineCols: number[] = [];
      const tmpC = new THREE.Color();

      const pushSeg = (a: THREE.Vector3, b: THREE.Vector3, dA: number, dB: number) => {
        dendriteVerts.push(a.x, a.y, a.z, b.x, b.y, b.z);
        tmpC.copy(catColor).lerp(tipColor, dA);
        dendriteCols.push(tmpC.r, tmpC.g, tmpC.b);
        tmpC.copy(catColor).lerp(tipColor, dB);
        dendriteCols.push(tmpC.r, tmpC.g, tmpC.b);
      };

      const growBranch = (
        origin: THREE.Vector3,
        dir: THREE.Vector3,
        len: number,
        depth: number,
        seed: number,
      ) => {
        // Curved 2-segment organic limb
        const up = Math.abs(dir.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
        const perp = new THREE.Vector3().crossVectors(dir, up).normalize();
        const perp2 = new THREE.Vector3().crossVectors(dir, perp).normalize();
        const w1 = (hash(seed * 3.1) - 0.5) * len * 0.28;
        const w2 = (hash(seed * 7.7) - 0.5) * len * 0.26;
        const mid = origin
          .clone()
          .addScaledVector(dir, len * 0.52)
          .addScaledVector(perp, w1)
          .addScaledVector(perp2, w2 * 0.5);
        const tip = origin
          .clone()
          .addScaledVector(dir, len)
          .addScaledVector(perp, -w1 * 0.35)
          .addScaledVector(perp2, w2);

        const c0 = Math.min(1, depth * 0.34);
        const c1 = Math.min(1, c0 + 0.16);
        const c2 = Math.min(1, c0 + 0.32);
        pushSeg(origin, mid, c0, c1);
        pushSeg(mid, tip, c1, c2);

        // Add tiny synaptic spines along secondary & tertiary branches
        if (depth >= 1) {
          spineVerts.push(mid.x, mid.y, mid.z);
          spineCols.push(tipColor.r, tipColor.g, tipColor.b);
          if (depth >= 2 || isMobile) {
            spineVerts.push(tip.x, tip.y, tip.z);
            spineCols.push(1, 1, 1);
          }
        }

        const maxDepth = isMobile ? 1 : 2;
        if (depth >= maxDepth) return;
        const kids = depth === 0 ? 2 : hash(seed * 11.3) > 0.38 ? 2 : 1;
        for (let k = 0; k < kids; k++) {
          const sign = k === 0 ? 1 : -1;
          const spread = 0.42 + hash(seed + k * 5.7) * 0.36;
          const twist = (hash(seed * 2.9 + k * 9.1) - 0.5) * 0.45;
          const nextDir = dir
            .clone()
            .addScaledVector(perp, sign * spread)
            .addScaledVector(perp2, twist)
            .normalize();
          growBranch(tip, nextDir, len * (0.58 + hash(seed + k * 3.3) * 0.14), depth + 1, seed * 1.7 + k * 13.3 + depth);
        }
      };

      for (let d = 0; d < primaryDendrites; d++) {
        // One prominent apical dendrite near +Y on important neurons for pyramidal realism
        let dir: THREE.Vector3;
        if (d === 0 && n.important) {
          dir = new THREE.Vector3((hash(i * 5) - 0.5) * 0.35, 1, (hash(i * 9) - 0.5) * 0.35).normalize();
        } else {
          const phi = hash(i * 17.3 + d * 4.1) * Math.PI * 2;
          const cosT = hash(i * 23.7 + d * 7.9) * 2 - 1;
          const sinT = Math.sqrt(Math.max(0, 1 - cosT * cosT));
          dir = new THREE.Vector3(Math.cos(phi) * sinT, cosT, Math.sin(phi) * sinT);
        }
        const rootOffset = dir.clone().multiplyScalar(baseR * 0.78);
        const startLen = (n.important ? 0.125 : 0.095) + hash(i * 11 + d * 3) * 0.045;
        growBranch(rootOffset, dir, startLen, 0, i * 31.7 + d * 11.1 + 1.3);
      }

      const dendriteGeo = new THREE.BufferGeometry();
      dendriteGeo.setAttribute("position", new THREE.Float32BufferAttribute(dendriteVerts, 3));
      dendriteGeo.setAttribute("color", new THREE.Float32BufferAttribute(dendriteCols, 3));
      const dendriteMat = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.45,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const dendrites = new THREE.LineSegments(dendriteGeo, dendriteMat);

      // Tiny fluorescence synaptic spine / bouton terminals
      const spineGeo = new THREE.BufferGeometry();
      spineGeo.setAttribute("position", new THREE.Float32BufferAttribute(spineVerts, 3));
      spineGeo.setAttribute("color", new THREE.Float32BufferAttribute(spineCols, 3));
      const spineMat = new THREE.PointsMaterial({
        size: isMobile ? 0.024 : 0.028,
        vertexColors: true,
        map: nodeGlowTex,
        transparent: true,
        opacity: 0.52,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      });
      const spines = new THREE.Points(spineGeo, spineMat);
      dendrites.add(spines);

      group.add(halo, dendrites, sphere, nucleus);
      group.position.copy(nodeBrainPositions[i]);
      root.add(group);
      return {
        node: n,
        idx: i,
        group,
        sphere,
        sphereMat,
        nucleusMat,
        halo,
        haloMat,
        dendriteMat,
        spineMat,
        dendrites,
        flash: 0,
        curPos: nodeBrainPositions[i].clone(),
      };
    });

    // ── 6. Myelinated Organic Axons, Nodes of Ranvier & Synaptic Boutons ────
    const SEGMENTS = 40;
    const TAIL_BEADS = 6; // crisp action-potential wavefront + decaying phosphor tail
    const RANVIER_NODES = isMobile ? 3 : 4; // glowing myelin-gap nodes along each axon
    const edgeEntries = neuralEdges
      .filter(([a, b]) => nodeIdxMap.has(a) && nodeIdxMap.has(b))
      .map(([a, b], i) => {
        const idxA = nodeIdxMap.get(a)!;
        const idxB = nodeIdxMap.get(b)!;
        const baseCol = new THREE.Color(categoryMeta[neuralNodes[idxA].category].color);
        const targetCol = new THREE.Color(categoryMeta[neuralNodes[idxB].category].color);

        // Primary axon core filament with dynamic pulse vertex lighting
        const posArr = new Float32Array((SEGMENTS + 1) * 3);
        const colArr = new Float32Array((SEGMENTS + 1) * 3);
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.BufferAttribute(posArr, 3));
        geo.setAttribute("color", new THREE.BufferAttribute(colArr, 3));
        const mat = new THREE.LineBasicMaterial({
          vertexColors: true,
          transparent: true,
          opacity: 0.28,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const line = new THREE.Line(geo, mat);
        root.add(line);

        // Soft myelin-sheath outer fiber (slightly offset parallel curve for organic thickness)
        const sheathArr = new Float32Array((SEGMENTS + 1) * 3);
        const sheathGeo = new THREE.BufferGeometry();
        sheathGeo.setAttribute("position", new THREE.BufferAttribute(sheathArr, 3));
        const sheathMat = new THREE.LineBasicMaterial({
          color: baseCol.clone().lerp(targetCol, 0.5),
          transparent: true,
          opacity: 0.14,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const sheath = new THREE.Line(sheathGeo, sheathMat);
        root.add(sheath);

        // Nodes of Ranvier glints (subtle saltatory conduction hotspots along axon)
        const ranvierSprites = Array.from({ length: RANVIER_NODES }, (_, rIdx) => {
          const rMat = new THREE.SpriteMaterial({
            map: nodeGlowTex,
            color: baseCol.clone().lerp(targetCol, (rIdx + 1) / (RANVIER_NODES + 1)),
            transparent: true,
            opacity: 0,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          });
          const sp = new THREE.Sprite(rMat);
          sp.scale.setScalar(0.055);
          root.add(sp);
          return { sprite: sp, mat: rMat, t: (rIdx + 1) / (RANVIER_NODES + 1) };
        });

        // Comet-tail action potential sprites traveling along the axon
        const tailSprites = Array.from({ length: TAIL_BEADS }, (_, k) => {
          const pMat = new THREE.SpriteMaterial({
            map: nodeGlowTex,
            color: k === 0 ? "#ffffff" : baseCol.clone().lerp(new THREE.Color("#ffffff"), 0.58 - k * 0.08),
            transparent: true,
            opacity: 0,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          });
          const sp = new THREE.Sprite(pMat);
          sp.scale.setScalar(0.11);
          root.add(sp);
          return { sprite: sp, mat: pMat };
        });

        const speed = 0.28 + hash(i + 7) * 0.3;
        const phase = hash(i * 3.1 + 11);
        const bendSign = i % 2 === 0 ? 1 : -1;
        const wobbleAmp = 0.1 + hash(i * 9.3) * 0.12;
        return {
          a,
          b,
          idxA,
          idxB,
          baseCol,
          targetCol,
          geo,
          posArr,
          colArr,
          mat,
          line,
          sheathGeo,
          sheathArr,
          sheathMat,
          sheath,
          ranvierSprites,
          tailSprites,
          speed,
          phase,
          bendSign,
          wobbleAmp,
          prevU: phase,
        };
      });

    // Reusable scratch vectors (zero per-frame GC churn)
    const tmpA = new THREE.Vector3();
    const tmpB = new THREE.Vector3();
    const tmpMid = new THREE.Vector3();
    const tmpSide = new THREE.Vector3();
    const tmpP = new THREE.Vector3();
    const projV = new THREE.Vector3();
    const worldV = new THREE.Vector3();
    const curveScratch = new THREE.QuadraticBezierCurve3();

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let visible = true;
    let morph = stateRef.current.isNetwork ? 1 : 0;
    let lastTs = performance.now();
    let brainHovered = false;
    let hoverSmooth = 0;

    // Rotation state — dramatic 3/4 sculptural angle matching slide 5
    let curPitch = 0.08;
    let curYaw = -0.58;
    let dragDx = 0;
    let dragDy = 0;
    let mx = 0;
    let my = 0;
    let pointerDownAt: [number, number] | null = null;
    let dragging = false;
    let dragLast: [number, number] | null = null;
    let lastResetNonce = stateRef.current.resetNonce;

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const hitTargets = root.children.filter((c) => c instanceof THREE.Mesh && (c as THREE.Mesh).material === brainMat);

    const tmpC1 = new THREE.Vector3();
    const tmpC2 = new THREE.Vector3();
    const tmpPerp = new THREE.Vector3();
    const tmpCol = new THREE.Color();
    const whiteCol = new THREE.Color("#ffffff");
    const cubicScratch = new THREE.CubicBezierCurve3();

    const updateCurveGeometry = (
      e: (typeof edgeEntries)[number],
      m: number,
      pulseU: number,
      pulseStrength: number,
    ) => {
      tmpA.copy(nodeEntries[e.idxA].curPos);
      tmpB.copy(nodeEntries[e.idxB].curPos);
      const dist = tmpA.distanceTo(tmpB);
      tmpMid.copy(tmpA).add(tmpB).multiplyScalar(0.5);
      tmpSide.copy(tmpMid);
      if (tmpSide.lengthSq() < 0.01) tmpSide.set(0, 1, 0);
      tmpSide.normalize();
      tmpPerp.copy(tmpB).sub(tmpA).cross(tmpSide);
      if (tmpPerp.lengthSq() < 0.001) tmpPerp.set(0, 1, 0);
      tmpPerp.normalize();

      // Organic S-curve axon control points (subtle biological drift instead of rigid arc)
      const arch = (0.12 + dist * 0.14) * (0.65 + m * 0.35);
      const wob = e.wobbleAmp * e.bendSign * m;
      tmpC1.lerpVectors(tmpA, tmpB, 0.33).addScaledVector(tmpSide, arch * 0.85).addScaledVector(tmpPerp, wob);
      tmpC2.lerpVectors(tmpA, tmpB, 0.67).addScaledVector(tmpSide, arch * 0.55).addScaledVector(tmpPerp, -wob * 0.8);

      cubicScratch.v0.copy(tmpA);
      cubicScratch.v1.copy(tmpC1);
      cubicScratch.v2.copy(tmpC2);
      cubicScratch.v3.copy(tmpB);

      const arr = e.posArr;
      const sArr = e.sheathArr;
      const cArr = e.colArr;
      for (let s = 0; s <= SEGMENTS; s++) {
        const t = s / SEGMENTS;
        cubicScratch.getPoint(t, tmpP);
        arr[s * 3] = tmpP.x;
        arr[s * 3 + 1] = tmpP.y;
        arr[s * 3 + 2] = tmpP.z;

        // Subtle organic myelin-sheath thickness offset along normal
        const taper = Math.sin(t * Math.PI) * 0.011 * m;
        sArr[s * 3] = tmpP.x + tmpPerp.x * taper;
        sArr[s * 3 + 1] = tmpP.y + tmpPerp.y * taper;
        sArr[s * 3 + 2] = tmpP.z + tmpPerp.z * taper;

        // Brighten the axon fiber directly underneath the passing action potential!
        const dPulse = pulseU >= 0 ? Math.abs(t - pulseU) : 99;
        const glow = pulseU >= 0 ? Math.exp(-dPulse * dPulse * 38) * pulseStrength : 0;
        tmpCol.copy(e.baseCol).lerp(e.targetCol, t).lerp(whiteCol, Math.min(1, glow * 0.94));
        const boost = 1 + glow * 1.5;
        cArr[s * 3] = Math.min(1, tmpCol.r * boost);
        cArr[s * 3 + 1] = Math.min(1, tmpCol.g * boost);
        cArr[s * 3 + 2] = Math.min(1, tmpCol.b * boost);
      }
      e.geo.attributes.position.needsUpdate = true;
      e.geo.attributes.color.needsUpdate = true;
      e.sheathGeo.attributes.position.needsUpdate = true;
    };

    const draw = (ts = performance.now()) => {
      cancelAnimationFrame(rafId);
      const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts;
      const tSec = ts / 1000;

      // Smooth morph transition (0 = brain, 1 = neural network)
      const targetMorph = stateRef.current.isNetwork ? 1 : 0;
      if (reduce) {
        morph = targetMorph;
      } else {
        const rate = targetMorph > morph ? 0.56 : 0.68; // ~1.8s open, ~1.5s return
        const step = dt * rate;
        morph = Math.abs(targetMorph - morph) < step ? targetMorph : morph + Math.sign(targetMorph - morph) * step;
      }
      const mEase = easeInOutCubic(morph);

      if (stateRef.current.resetNonce !== lastResetNonce) {
        lastResetNonce = stateRef.current.resetNonce;
        dragDx = 0;
        dragDy = 0;
      }

      hoverSmooth += ((brainHovered ? 1 : 0) - hoverSmooth) * (reduce ? 1 : 0.12);

      // Update shaders
      brainUniforms.uTime.value = tSec;
      brainUniforms.uMorph.value = mEase;
      brainUniforms.uHover.value = hoverSmooth;
      cloudUniforms.uTime.value = tSec;
      cloudUniforms.uMorph.value = mEase;

      // Camera distance adjusts slightly wider for the expanded constellation
      const baseZ = cam.aspect < 1 ? 6.9 : 5.15;
      const netZ = cam.aspect < 1 ? 7.6 : 5.65;
      cam.position.z = (baseZ + (netZ - baseZ) * mEase) / stateRef.current.zoom;

      // Smooth rotation targets (3/4 view matching slide 5 -> open network)
      let goalPitch = THREE.MathUtils.lerp(0.08, 0.06, mEase);
      let goalYaw = THREE.MathUtils.lerp(-0.58, -0.18, mEase);
      if (stateRef.current.isNetwork && stateRef.current.focusTarget) {
        const ft = stateRef.current.focusTarget;
        goalYaw = Math.atan2(-ft.x, Math.max(0.8, ft.z + 1.4)) * 0.45;
        goalPitch = THREE.MathUtils.clamp(ft.y * 0.12, -0.22, 0.22);
      }

      curPitch += (goalPitch - curPitch) * (reduce ? 1 : 0.06);
      curYaw += (goalYaw - curYaw) * (reduce ? 1 : 0.055);
      if (!dragging) {
        dragDx *= 0.96;
        dragDy *= 0.985;
      }
      const ambientSway = reduce || stateRef.current.activeNodeId ? 0 : Math.sin(tSec * 0.28) * (mEase > 0.5 ? 0.1 : 0.13);
      root.rotation.set(
        THREE.MathUtils.clamp(curPitch + dragDx + my * 0.07, -0.6, 0.6),
        curYaw + dragDy + mx * 0.12 + ambientSway,
        0,
      );

      // Internal core surge during opening/closing transition
      const surge = smoothstep(0.02, 0.34, mEase) * (1 - smoothstep(0.55, 0.95, mEase));
      coreSprite.material.opacity = 0.24 * (1 - mEase * 0.55) + surge * 0.72 + hoverSmooth * 0.16 * (1 - mEase);
      const coreScale = 2.1 + surge * 1.9 + Math.sin(tSec * 1.3) * 0.08;
      coreSprite.scale.set(coreScale, coreScale * 0.88, 1);

      // Cortical surface filaments light up right before opening, then gracefully vanish
      const filamentAlpha = (1 - smoothstep(0.28, 0.72, mEase)) * (0.2 + surge * 0.7 + hoverSmooth * 0.24);
      for (let f = 0; f < filamentLines.length; f++) {
        (filamentLines[f].material as THREE.LineBasicMaterial).opacity = filamentAlpha * (f % 2 === 0 ? 1 : 0.78);
      }

      // Morph all 23 ecosystem nodes from brain cortex out to spacious network constellation
      const L = stateRef.current.lit;
      const activeId = stateRef.current.activeNodeId;
      for (let i = 0; i < nodeEntries.length; i++) {
        const entry = nodeEntries[i];
        const delay = (i / nodeEntries.length) * 0.18;
        const localT = clamp01((mEase - delay) / (1 - 0.18));
        const ease = easeInOutCubic(localT);
        entry.curPos.lerpVectors(nodeBrainPositions[i], nodeNetPositions[i], ease);
        // Gentle floating motion once expanded
        if (!reduce && mEase > 0.35) {
          const floatAmt = 0.028 * mEase;
          entry.curPos.y += Math.sin(tSec * 0.85 + i * 1.3) * floatAmt;
          entry.curPos.x += Math.cos(tSec * 0.65 + i * 1.9) * floatAmt * 0.6;
        }
        entry.group.position.copy(entry.curPos);

        // Decay synaptic depolarization flash smoothly
        entry.flash = Math.max(0, entry.flash - dt * 2.2);

        const isLit = !L || L.has(entry.node.id);
        const isExact = activeId === entry.node.id;
        const reveal = smoothstep(0.06, 0.42, mEase);
        const flashBoost = entry.flash * mEase;

        entry.sphereMat.opacity = isNetworkRef.current
          ? Math.min(1, (isLit ? 0.78 : 0.14) * (0.35 + reveal * 0.65) + flashBoost * 0.35)
          : 0.16 + hoverSmooth * 0.3;
        entry.nucleusMat.opacity = isNetworkRef.current
          ? Math.min(1, (isLit ? 0.95 : 0.18) * (0.25 + reveal * 0.75) + flashBoost * 0.4)
          : 0.22 + hoverSmooth * 0.25;
        entry.haloMat.opacity = isNetworkRef.current
          ? Math.min(1, (isExact ? 0.95 : isLit ? 0.56 : 0.06) * (0.3 + reveal * 0.7) + flashBoost * 0.52)
          : 0.08 + hoverSmooth * 0.2;
        entry.dendriteMat.opacity = isNetworkRef.current
          ? Math.min(0.9, (isExact ? 0.85 : isLit ? 0.5 : 0.06) * smoothstep(0.32, 0.82, mEase) + flashBoost * 0.42)
          : 0;
        entry.spineMat.opacity = isNetworkRef.current
          ? Math.min(0.95, (isExact ? 0.9 : isLit ? 0.58 : 0.05) * smoothstep(0.45, 0.9, mEase) + flashBoost * 0.45)
          : 0;
        entry.dendrites.rotation.y += reduce ? 0 : dt * 0.032 * (i % 2 === 0 ? 1 : -1);

        const s =
          (isExact ? 1.48 : isLit && L ? 1.2 : entry.node.important ? 1.06 : 0.9) +
          flashBoost * 0.24;
        entry.group.scale.setScalar(s * (isNetworkRef.current ? 0.68 + mEase * 0.4 : 0.34 + mEase * 0.65));
      }

      // Dynamic branched axons & cascading multi-bead action-potential signals
      const boostElapsed = (ts - stateRef.current.pulseBoostAt) / 1000;
      const boostFactor = boostElapsed >= 0 && boostElapsed < 2.2 ? 1 - boostElapsed / 2.2 : 0;
      const drawProgress = smoothstep(0.32, 0.94, mEase);

      const traceEdges = stateRef.current.traceEdges;
      for (let i = 0; i < edgeEntries.length; i++) {
        const e = edgeEntries[i];
        const eKey = edgeKey(e.a, e.b);
        const traceSrc = traceEdges?.get(eKey);
        const isTraced = Boolean(traceSrc);
        const connected = traceEdges
          ? isTraced
          : !L || (L.has(e.a) && L.has(e.b));
        const directActive = isTraced || Boolean(activeId && (e.a === activeId || e.b === activeId));
        const reverseDir = isTraced
          ? traceSrc === e.b
          : Boolean(activeId && e.b === activeId); // fire strictly along traced path or outward from clicked neuron!

        const showPulse =
          !reduce &&
          mEase > 0.45 &&
          (directActive || (!traceEdges && connected && (Boolean(L) || i % 2 === 0 || i % 3 === 1)));

        const spd = e.speed * (directActive ? 1.55 + boostFactor * 1.1 : 1);
        const rawU = (tSec * spd + e.phase) % 1;
        const headU = reverseDir ? 1 - rawU : rawU;

        // Trigger brief synaptic arrival flash on destination neuron when signal lands
        if (showPulse) {
          const wrapped = rawU < e.prevU;
          if (wrapped) {
            const destIdx = reverseDir ? e.idxA : e.idxB;
            nodeEntries[destIdx].flash = Math.min(1, nodeEntries[destIdx].flash + (directActive ? 0.95 : 0.52));
          }
          e.prevU = rawU;
        }

        const pulseStrength = showPulse ? (directActive ? 1.0 : L ? 0.72 : 0.55) : 0;
        updateCurveGeometry(e, mEase, showPulse ? headU : -1, pulseStrength);

        // Reveal connections smoothly outward from 0 -> full curve
        const segCount = Math.floor((SEGMENTS + 1) * (mEase < 0.05 ? 0 : drawProgress));
        e.geo.setDrawRange(0, segCount);
        e.sheathGeo.setDrawRange(0, segCount);

        const baseOp = directActive
          ? 0.92
          : L
            ? connected
              ? 0.58
              : 0.04
            : 0.3;
        e.mat.opacity = baseOp * drawProgress;
        e.sheathMat.opacity = (directActive ? 0.38 : L ? (connected ? 0.18 : 0.015) : 0.12) * drawProgress;

        // Nodes of Ranvier saltatory-conduction glints flare as the action potential passes each gap!
        for (let r = 0; r < e.ranvierSprites.length; r++) {
          const rs = e.ranvierSprites[r];
          cubicScratch.getPoint(rs.t, rs.sprite.position);
          const distR = showPulse ? Math.abs(headU - rs.t) : 99;
          const jump = showPulse ? Math.exp(-distR * distR * 95) : 0;
          rs.mat.opacity =
            drawProgress * (connected ? 0.14 + jump * (directActive ? 0.82 : 0.55) : 0.02);
          rs.sprite.scale.setScalar((directActive ? 0.075 : 0.05) + jump * 0.085);
        }

        // Position bright wavefront + decaying comet tail along the curved axon
        for (let k = 0; k < e.tailSprites.length; k++) {
          const tspr = e.tailSprites[k];
          if (!showPulse) {
            tspr.mat.opacity = 0;
            continue;
          }
          const trailOffset = k * 0.032 * (reverseDir ? -1 : 1);
          const u = headU - trailOffset;
          if (u < 0 || u > 1) {
            tspr.mat.opacity = 0;
            continue;
          }
          cubicScratch.getPoint(u, tspr.sprite.position);
          const edgeFade = Math.sin(u * Math.PI);
          const decay = Math.pow(0.62, k);
          tspr.mat.opacity =
            edgeFade * decay * (directActive ? 0.98 : L ? 0.8 : 0.58) * drawProgress;
          const baseScale = directActive ? 0.175 : 0.125;
          tspr.sprite.scale.setScalar(baseScale * (1 - k * 0.13) * (0.85 + edgeFade * 0.3));
        }
      }

      renderer.render(scene, cam);

      // Project interactive HTML labels when the network expands
      const labelAlphaGlobal = smoothstep(0.66, 0.96, mEase);
      for (let i = 0; i < nodeEntries.length; i++) {
        const tag = tagRefs.current[i];
        if (!tag) continue;
        const entry = nodeEntries[i];
        const isLit = !L || L.has(entry.node.id);
        const isExact = activeId === entry.node.id;

        if (labelAlphaGlobal < 0.02) {
          tag.style.opacity = "0";
          tag.style.pointerEvents = "none";
          continue;
        }
        entry.group.getWorldPosition(worldV);
        const behind = worldV.z < -0.35;
        projV.copy(worldV).project(cam);
        const px = ((projV.x + 1) / 2) * el.clientWidth;
        const py = ((1 - projV.y) / 2) * el.clientHeight;
        tag.style.transform = `translate(${px}px, ${py}px) translate(-50%, -50%)`;
        const op = !isLit ? 0.16 : behind && !isExact ? 0.42 : 1;
        tag.style.opacity = String(labelAlphaGlobal * op);
        tag.style.pointerEvents = labelAlphaGlobal > 0.35 ? "auto" : "none";
      }

      if (visible && (!reduce || Math.abs(targetMorph - morph) > 0.001)) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const isNetworkRef = { current: stateRef.current.isNetwork };
    const origRedraw = () => {
      isNetworkRef.current = stateRef.current.isNetwork;
      draw(performance.now());
    };
    stateRef.current.redraw = origRedraw;

    const resize = () => {
      const w = Math.max(1, el.clientWidth);
      const h = Math.max(1, el.clientHeight);
      renderer.setSize(w, h);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
      origRedraw();
    };

    const onDown = (e: PointerEvent) => {
      pointerDownAt = [e.clientX, e.clientY];
      dragLast = [e.clientX, e.clientY];
      dragging = true;
      el.style.cursor = "grabbing";
    };

    const onMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
      my = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;

      // Hover glow detection on the brain before opening
      if (!stateRef.current.isNetwork) {
        pointerNdc.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
        pointerNdc.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
        raycaster.setFromCamera(pointerNdc, cam);
        brainHovered = raycaster.intersectObjects(hitTargets, false).length > 0;
        if (!dragging) el.style.cursor = brainHovered ? "pointer" : "grab";
      }

      if (dragging && dragLast) {
        dragDy += (e.clientX - dragLast[0]) * 0.0085;
        if (e.pointerType === "mouse") dragDx += (e.clientY - dragLast[1]) * 0.006;
        dragLast = [e.clientX, e.clientY];
        if (reduce) origRedraw();
      }
    };

    const onUp = (e: PointerEvent) => {
      const moved = pointerDownAt
        ? Math.hypot(e.clientX - pointerDownAt[0], e.clientY - pointerDownAt[1])
        : 99;
      dragging = false;
      dragLast = null;
      pointerDownAt = null;
      el.style.cursor = brainHovered && !stateRef.current.isNetwork ? "pointer" : "grab";

      // Click (not drag) directly on canvas
      if (moved < 6) {
        if (!stateRef.current.isNetwork) {
          setIsNetwork(true);
        } else {
          setSelectedId(null);
        }
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (!stateRef.current.isNetwork) return;
      e.preventDefault();
      setZoom((z) =>
        Math.min(1.65, Math.max(0.7, Number((z - Math.sign(e.deltaY) * 0.08).toFixed(2)))),
      );
    };

    const onDblClick = () => {
      if (stateRef.current.isNetwork) {
        stateRef.current.returnToBrain();
      }
    };

    renderer.domElement.addEventListener("pointerdown", onDown);
    renderer.domElement.addEventListener("pointerup", onUp);
    renderer.domElement.addEventListener("dblclick", onDblClick);
    renderer.domElement.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointercancel", () => {
      dragging = false;
      dragLast = null;
      pointerDownAt = null;
    });

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        lastTs = performance.now();
        origRedraw();
      } else {
        cancelAnimationFrame(rafId);
      }
    });
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    io.observe(el);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onDown);
      renderer.domElement.removeEventListener("pointerup", onUp);
      renderer.domElement.removeEventListener("dblclick", onDblClick);
      renderer.domElement.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointermove", onMove);
      coreTex.dispose();
      nodeGlowTex.dispose();
      brainMat.dispose();
      cloudGeo.dispose();
      cloudMat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [webglFallback]);

  const selectedNode = selectedId ? nodeMap.get(selectedId) ?? null : null;
  const hoveredNode =
    isNetwork && hoveredId && hoveredId !== selectedId && !traceOpen
      ? nodeMap.get(hoveredId) ?? null
      : null;
  const connectedNodes = useMemo(() => {
    if (!selectedNode) return [];
    const nbs = getNeighbors(selectedNode.id);
    return neuralNodes.filter((n) => n.id !== selectedNode.id && nbs.has(n.id));
  }, [selectedNode]);

  const handleReturnToBrain = () => {
    setSelectedId(null);
    setHoveredId(null);
    setTraceOpen(false);
    setMode("all");
    setSearch("");
    setZoom(1);
    setIsNetwork(false);
    setResetNonce((n) => n + 1);
  };
  stateRef.current.returnToBrain = handleReturnToBrain;

  useEffect(() => {
    if (!isNetwork) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (document.querySelector("dialog[open]")) return;
      if (selectedId) setSelectedId(null);
      else if (traceOpen) setTraceOpen(false);
      else if (search) setSearch("");
      else handleReturnToBrain();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isNetwork, selectedId, traceOpen, search]);

  const handleResetView = () => {
    setSelectedId(null);
    setHoveredId(null);
    setTraceOpen(false);
    setMode("all");
    setSearch("");
    setZoom(1);
    setResetNonce((n) => n + 1);
  };

  const handleSearchKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && searchMatches && searchMatches.size > 0) {
      const first = [...searchMatches][0];
      setSelectedId(first);
    }
  };

  if (webglFallback) {
    return (
      <div className={`flex h-full w-full flex-col gap-3 ${className}`}>
        <StaticBrainFallback
          selectedId={selectedId}
          onSelect={(id) => setSelectedId((prev) => (prev === id ? null : id))}
        />
        {selectedNode && (
          <BrainPanel
            node={selectedNode}
            connectedNodes={connectedNodes}
            onSelect={(id) => setSelectedId(id)}
            onClose={() => setSelectedId(null)}
          />
        )}
      </div>
    );
  }

  return (
    <div className={`flex h-full w-full flex-col justify-between bg-transparent text-[#f2efe8] ${className}`}>
      {/* Compact top control bar — appears cleanly once transformed into the neural network */}
      <div className="min-h-[34px] lg:pr-6">
        {!isNetwork ? (
          <div className="flex items-center justify-between gap-3 lg:justify-end">
            <button
              type="button"
              onClick={() => setIsNetwork(true)}
              className="mono inline-flex items-center gap-2 border border-white/25 bg-[#0e0f14]/80 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#f2efe8] transition-colors hover:border-[#6a9cff] hover:text-white"
            >
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#36d9d0]"
                style={{ boxShadow: "0 0 8px #36d9d0" }}
              />
              Open Neural Network
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-1.5 lg:justify-end">
            {networkModes.map((m) => {
              const active = mode === m.id && !selectedId;
              return (
                <button
                  key={m.id}
                  type="button"
                  title={m.hint}
                  aria-pressed={active}
                  onClick={() => {
                    setSelectedId(null);
                    setSearch("");
                    setMode((prev) => (prev === m.id ? "all" : m.id));
                  }}
                  className={`mono border px-2.5 py-1.5 text-[9.5px] uppercase tracking-[0.15em] transition-colors ${
                    active
                      ? "border-[#a68bff] bg-[#a68bff]/15 text-white"
                      : "border-white/15 bg-[#0e0f14]/80 text-[#c8c4bc] hover:border-white/45 hover:text-[#f2efe8]"
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSelectedId(null);
                setSearch(e.target.value);
              }}
              onKeyDown={handleSearchKey}
              placeholder="Search node..."
              aria-label="Search technologies or projects"
              className="mono w-32 border border-white/15 bg-[#0e0f14]/85 px-2.5 py-1.5 text-[9.5px] text-[#f2efe8] placeholder:text-[#7e808a] focus:border-[#6a9cff] focus:outline-none sm:w-36"
            />
            <button
              type="button"
              aria-pressed={traceOpen}
              onClick={() => {
                setSelectedId(null);
                setTraceOpen((v) => !v);
              }}
              className={`mono border px-2.5 py-1.5 text-[9.5px] uppercase tracking-[0.15em] transition-colors ${
                traceOpen
                  ? "border-[#36d9d0] bg-[#36d9d0]/15 text-[#9bf6f0]"
                  : "border-white/15 bg-[#0e0f14]/80 text-[#c8c4bc] hover:border-[#36d9d0]/70 hover:text-white"
              }`}
            >
              Trace Path
            </button>
            <button
              type="button"
              onClick={handleReturnToBrain}
              className="mono border border-[#ff9b60]/70 bg-[#ff9b60]/10 px-3 py-1.5 text-[9.5px] uppercase tracking-[0.16em] text-[#ffc099] transition-colors hover:border-[#ff9b60] hover:text-white"
            >
              Return to Brain
            </button>
          </div>
        )}
        {isNetwork && traceOpen && (
          <div className="mt-2 flex flex-wrap items-center gap-2 border border-[#a68bff]/40 bg-[#0d0e15]/92 px-3 py-2 lg:justify-end">
            <span className="mono text-[9px] uppercase tracking-[0.18em] text-[#c6b4ff]">Trace:</span>
            <select
              aria-label="Trace start node"
              value={traceFrom}
              onChange={(e) => setTraceFrom(e.target.value)}
              className="mono border border-white/15 bg-[#151722] px-2 py-1 text-[9.5px] text-[#f2efe8] focus:border-[#36d9d0] focus:outline-none"
            >
              {neuralNodes.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.name}
                </option>
              ))}
            </select>
            <span className="mono text-[10px] text-[#9e9a92]">→</span>
            <select
              aria-label="Trace destination node"
              value={traceTo}
              onChange={(e) => setTraceTo(e.target.value)}
              className="mono border border-white/15 bg-[#151722] px-2 py-1 text-[9.5px] text-[#f2efe8] focus:border-[#36d9d0] focus:outline-none"
            >
              {neuralNodes.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.name}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setTraceOpen(false)}
              className="mono border border-white/15 px-2 py-1 text-[9px] uppercase tracking-[0.14em] text-[#c8c4bc] hover:border-white/50 hover:text-white"
            >
              Clear ✕
            </button>
          </div>
        )}
      </div>

      {/* Main 3D Canvas Stage */}
      <div className="relative my-2 h-[54svh] min-h-[380px] w-full lg:h-[72svh]">
        <div
          ref={host}
          role="region"
          aria-label={isNetwork ? "Interactive 3D neural network of skills and projects" : "Interactive 3D brain — click to transform into neural network"}
          className="relative h-full w-full cursor-pointer overflow-hidden"
        >
          {neuralNodes.map((n, i) => {
            const isLit = lit?.has(n.id) ?? false;
            const isSelected = selectedId === n.id;
            const isHovered = hoveredId === n.id;
            const cat = categoryMeta[n.category];
            const showLabel = isNetwork && (isSelected || isHovered || (lit ? isLit : Boolean(n.important)));
            return (
              <button
                key={n.id}
                ref={(el) => {
                  tagRefs.current[i] = el;
                }}
                type="button"
                aria-label={`${n.name} (${cat.label}) — click to inspect`}
                aria-pressed={isSelected}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedId((prev) => (prev === n.id ? null : n.id));
                }}
                onPointerEnter={() => setHoveredId(n.id)}
                onPointerLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(n.id)}
                onBlur={() => setHoveredId(null)}
                style={{ opacity: 0, pointerEvents: "none" }}
                className="group absolute left-0 top-0 h-8 w-8 rounded-full transition-opacity duration-200 focus:outline-none"
              >
                <span
                  aria-hidden
                  className={`pointer-events-none block h-full w-full rounded-full border transition-opacity ${
                    isSelected || isHovered
                      ? "border-white/75 opacity-100"
                      : "border-transparent opacity-0 group-focus-visible:border-[#6a9cff] group-focus-visible:opacity-100"
                  }`}
                />
                {showLabel && (
                  <span
                    className={`mono pointer-events-none absolute left-full top-1/2 ml-1 -translate-y-1/2 whitespace-nowrap border px-1.5 py-0.5 text-[9.5px] uppercase tracking-[0.12em] backdrop-blur-sm ${
                      isSelected || isHovered
                        ? "border-white/60 bg-[#121218]/95 text-white"
                        : "border-white/15 bg-[#0a0b10]/85 text-[#e6e2da]"
                    }`}
                  >
                    {isHovered || isSelected ? n.name : n.shortLabel || n.name}
                    {isHovered && !isSelected && (
                      <span className="ml-1.5 text-[8px] text-[#9e9a92]">· Inspect</span>
                    )}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Subtle bottom hint / controls */}
        <div className="pointer-events-none absolute inset-x-0 bottom-1 flex items-end justify-between gap-3">
          <div className="pointer-events-auto flex items-center gap-1.5">
            {[
              ["+", 0.18, "Zoom in"],
              ["−", -0.18, "Zoom out"],
            ].map(([label, delta, aria]) => (
              <button
                key={label as string}
                type="button"
                aria-label={aria as string}
                onClick={() =>
                  setZoom((z) =>
                    Math.min(1.65, Math.max(0.7, Number((z + (delta as number)).toFixed(2)))),
                  )
                }
                className="h-9 w-9 border border-white/15 bg-[#0e0f14]/75 text-sm text-[#e6e2da] transition-colors hover:border-white/50 hover:text-white"
              >
                {label}
              </button>
            ))}
            {isNetwork && (
              <button
                type="button"
                onClick={handleResetView}
                className="mono h-9 border border-white/15 bg-[#0e0f14]/75 px-3 text-[9px] uppercase tracking-[0.16em] text-[#c8c4bc] transition-colors hover:border-white/50 hover:text-white"
              >
                Reset
              </button>
            )}
          </div>

          <p className="mono hidden pr-6 text-[9px] uppercase tracking-[0.2em] text-[#a8a49b] sm:block">
            {isNetwork
              ? "Drag to explore · Esc or double-click empty space to return"
              : "Click brain to reveal neural network · Drag to rotate"}
          </p>
        </div>
        {/* Floating Trace Path breadcrumb pill */}
        {isNetwork && traceOpen && (
          <div className="pointer-events-none absolute left-2 top-2 z-20 flex max-w-[calc(100%-1rem)] flex-wrap items-center gap-1.5 border border-[#a68bff]/55 bg-[#0c0d14]/92 px-3 py-2 backdrop-blur-sm sm:left-3">
            {activeTrace ? (
              <>
                <span className="mono mr-1 text-[9px] uppercase tracking-[0.18em] text-[#c6b4ff]">
                  Path ({activeTrace.path.length - 1} hop{activeTrace.path.length === 2 ? "" : "s"}):
                </span>
                {activeTrace.path.map((pn, idx) => (
                  <span key={pn.id} className="inline-flex items-center gap-1.5">
                    {idx > 0 && <span className="mono text-[10px] text-white/40">→</span>}
                    <span className="mono inline-flex items-center gap-1 text-[9.5px] uppercase tracking-[0.1em] text-white">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: categoryMeta[pn.category].color }}
                      />
                      {pn.shortLabel || pn.name}
                    </span>
                  </span>
                ))}
              </>
            ) : (
              <span className="mono text-[9.5px] uppercase tracking-[0.14em] text-[#c8c4bc]">
                Pick two different nodes to trace their connection
              </span>
            )}
          </div>
        )}

        {/* Quick Hover Preview Popup (shown before clicking a node) */}
        {hoveredNode && !selectedNode && (
          <div
            role="status"
            aria-live="polite"
            className="pointer-events-none absolute bottom-14 right-2 z-20 hidden max-w-[19rem] border bg-[#0e0f16]/94 p-3.5 text-[#f2efe8] shadow-[0_14px_40px_rgba(0,0,0,0.55)] backdrop-blur-sm sm:bottom-12 sm:right-6 sm:block"
            style={{ borderColor: `${categoryMeta[hoveredNode.category].color}99` }}
          >
            <p
              className="mono flex items-center gap-1.5 text-[8.5px] uppercase tracking-[0.2em]"
              style={{ color: categoryMeta[hoveredNode.category].color }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: categoryMeta[hoveredNode.category].color }}
              />
              {categoryMeta[hoveredNode.category].label} · Hover Preview
            </p>
            <p className="display mt-1 text-base font-medium text-white">{hoveredNode.name}</p>
            <p className="mt-1 line-clamp-2 text-[11.5px] leading-relaxed text-[#cfd2dc]">
              {hoveredNode.description}
            </p>
            <p className="mono mt-2 text-[8.5px] uppercase tracking-[0.15em] text-[#9e9a92]">
              Click to open full details →
            </p>
          </div>
        )}

        {/* Floating Contextual Node Panel — zero layout shift, always in view */}
        {isNetwork && selectedNode && (
          <div className="pointer-events-auto absolute bottom-14 left-2 right-2 z-20 max-h-[82%] overflow-y-auto sm:bottom-12 sm:left-auto sm:right-6 sm:w-[23.5rem]">
            <BrainPanel
              node={selectedNode}
              connectedNodes={connectedNodes}
              onSelect={(id) => setSelectedId(id)}
              onClose={() => setSelectedId(null)}
            />
          </div>
        )}
      </div>
    </div>
  );
}
