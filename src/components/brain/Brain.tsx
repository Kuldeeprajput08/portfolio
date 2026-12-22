"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import {
  cleanEdges,
  getNeighbors,
  neuralNodes,
  nodeMap,
  regions,
  type RegionId,
} from "@/data/neuralBrain";
import BrainPanel from "./BrainPanel";

// Exact brain surface math ported from portfolio-F
function surface(d: THREE.Vector3, side: number) {
  const { x, y, z } = d;
  const w = Math.sin(y * 5 + Math.sin(z * 4) * 2);
  const u = Math.sin(z * 5 + Math.sin(x * 6 + y * 3) * 1.6);
  const fold = 1 - Math.abs(Math.sin(x * 7 + w * 2.2) * 0.5 + Math.sin(y * 8 + u * 2.4) * 0.5);
  const s = 0.9 + fold * 0.13;
  const p = new THREE.Vector3(x * s * 0.95, y * s * (y < 0 ? 0.78 : 1.12), z * s * 1.55);
  if (p.x * side < 0) p.x *= 0.12; // flat inner face leaving central fissure
  p.x += side * 0.09;
  if (p.y < -0.25 && p.z > -0.3) p.y = -0.25 + (p.y + 0.25) * 0.65;
  return { p, fold };
}

// Region camera focus angles [pitch, yaw] so clicking any option smoothly rotates the brain to face it
const regionFocusAngles: Record<RegionId, [number, number]> = {
  experience: [0.06, -1.62], // turn slightly to showcase frontal lobe (left)
  erpica:     [0.24, -1.18], // tilt gently forward to showcase top parietal dome
  tech:       [-0.08, -1.16], // lift slightly to showcase temporal cluster
  projects:   [0.08, -0.68], // turn to showcase occipital lobe (right)
  identity:   [-0.18, -0.82], // lower-right edge facing cleanly forward
};

// Region directions on the FRONT-facing (+1) hemisphere so no region hides behind the brain
const regionDirs: Record<RegionId, [number, number, number, number]> = {
  experience: [1, 0.76, 0.28, 0.78],
  erpica:     [1, 0.68, 0.72, 0.12],
  tech:       [1, 0.94, -0.18, 0.24],
  projects:   [1, 0.78, 0.16, -0.74],
  identity:   [1, 0.82, -0.34, -0.42],
};

const regionColors: Record<RegionId, string> = {
  experience: "#ff9b60",
  erpica: "#a68bff",
  tech: "#36d9d0",
  projects: "#f06dc5",
  identity: "#6a9cff",
};

// Deterministically place every ecosystem node cleanly onto its brain region surface
function computeNodePositions() {
  const counts: Record<RegionId, number> = {
    experience: 0,
    erpica: 0,
    tech: 0,
    projects: 0,
    identity: 0,
  };
  return neuralNodes.map((n) => {
    const k = counts[n.region]++;
    const [side, rx, ry, rz] = regionDirs[n.region];
    // Wider, non-overlapping fan offsets across each region patch
    const dy = [0.06, -0.26, 0.28, -0.06, -0.38, 0.26, -0.2, 0.08][k % 8];
    const dz = [0.04, 0.34, -0.3, -0.48, 0.16, 0.36, -0.22, 0.5][k % 8];
    const d = new THREE.Vector3(side * rx, ry + dy, rz + dz).normalize();
    return surface(d, side).p.multiplyScalar(1.06);
  });
}

const nodePositions = computeNodePositions();
const nodeIdxMap = new Map(neuralNodes.map((n, i) => [n.id, i]));

export default function Brain({ className = "" }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const tagRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeRegion, setActiveRegion] = useState<RegionId | null>(null);
  const [zoom, setZoom] = useState(1);

  const focusId = hoveredId ?? selectedId;
  const lit = useMemo(() => {
    if (focusId) return getNeighbors(focusId);
    if (activeRegion) {
      return new Set(neuralNodes.filter((n) => n.region === activeRegion).map((n) => n.id));
    }
    return undefined;
  }, [focusId, activeRegion]);

  const activeFocusRegion: RegionId | null =
    activeRegion ?? (selectedId ? nodeMap.get(selectedId)?.region ?? null : null);

  const stateRef = useRef({
    lit,
    zoom,
    targetPitch: 0.08,
    targetYaw: -1.15,
    hasFocus: false,
    redraw: () => {},
  });
  stateRef.current.lit = lit;
  stateRef.current.zoom = zoom;
  if (activeFocusRegion) {
    const [tp, ty] = regionFocusAngles[activeFocusRegion];
    stateRef.current.targetPitch = tp;
    stateRef.current.targetYaw = ty;
    stateRef.current.hasFocus = true;
  } else {
    stateRef.current.targetPitch = 0.08;
    stateRef.current.targetYaw = -1.15;
    stateRef.current.hasFocus = false;
  }

  useEffect(() => {
    stateRef.current.redraw();
  }, [lit, zoom, activeFocusRegion]);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      el.dataset.fallback = "3D view unavailable on this device.";
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    renderer.domElement.style.touchAction = "pan-y";
    renderer.domElement.style.display = "block";
    el.prepend(renderer.domElement);

    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
    const brain = new THREE.Group();
    scene.add(brain);

    // Exact rainbow palette from portfolio-F
    const palette = ["#36d9d0", "#6a9cff", "#a68bff", "#f06dc5", "#ff9b60"].map(
      (c) => new THREE.Color(c),
    );
    const mat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
    });

    const paint = (geo: THREE.BufferGeometry, folds: number[]) => {
      const p = geo.attributes.position;
      const col: number[] = [];
      for (let i = 0; i < p.count; i++) {
        const t = THREE.MathUtils.clamp((p.getZ(i) + 1.6) / 3.2, 0, 0.999) * 4;
        const c = palette[Math.floor(t)]
          .clone()
          .lerp(palette[Math.floor(t) + 1], t % 1);
        c.multiplyScalar(
          0.06 + Math.pow(folds[i], 3) * 0.85 + Math.max(0, p.getY(i)) * 0.07,
        );
        col.push(c.r, c.g, c.b);
      }
      geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
      brain.add(new THREE.Mesh(geo, mat));
    };

    // Exact hemispheres, cerebellum, and brainstem geometry from portfolio-F
    for (const side of [-1, 1]) {
      const geo = new THREE.SphereGeometry(1, 180, 140);
      const p = geo.attributes.position;
      const folds: number[] = [];
      const v = new THREE.Vector3();
      for (let i = 0; i < p.count; i++) {
        const s = surface(v.fromBufferAttribute(p, i).normalize(), side);
        p.setXYZ(i, s.p.x, s.p.y, s.p.z);
        folds.push(s.fold);
      }
      paint(geo, folds);

      const cb = new THREE.SphereGeometry(1, 64, 48);
      const q = cb.attributes.position;
      const f: number[] = [];
      for (let i = 0; i < q.count; i++) {
        v.fromBufferAttribute(q, i);
        const stripe = 1 - Math.abs(Math.sin(v.y * 22));
        v.multiplyScalar(0.95 + stripe * 0.05);
        q.setXYZ(i, v.x * 0.46 + side * 0.36, v.y * 0.34 - 0.74, v.z * 0.5 - 0.88);
        f.push(stripe);
      }
      paint(cb, f);
    }

    const stem = new THREE.CylinderGeometry(0.2, 0.12, 0.85, 24, 8);
    stem.rotateX(0.35);
    stem.translate(0, -1.05, -0.35);
    paint(stem, Array(stem.attributes.position.count).fill(0.65));

    // Neural pathways & traveling pulses (exact portfolio-F Bezier curve logic & colours)
    const paths = cleanEdges
      .filter(([a, b]) => nodeIdxMap.has(a) && nodeIdxMap.has(b))
      .map(([a, b]) => {
        const idxA = nodeIdxMap.get(a)!;
        const idxB = nodeIdxMap.get(b)!;
        const A = nodePositions[idxA];
        const B = nodePositions[idxB];
        const mid = A.clone().add(B).normalize().multiplyScalar(2.05);
        const curve = new THREE.QuadraticBezierCurve3(A, mid, B);
        const line = new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(curve.getPoints(40)),
          new THREE.LineBasicMaterial({
            color: regionColors[neuralNodes[idxA].region],
            transparent: true,
          }),
        );
        const pulse = new THREE.Mesh(
          new THREE.SphereGeometry(0.028, 8, 8),
          new THREE.MeshBasicMaterial({ color: "#ffffff" }),
        );
        brain.add(line, pulse);
        return { a, b, curve, line, pulse };
      });

    // 3D Node dots projected directly onto interactive HTML buttons
    const dots = nodePositions.map((p, i) => {
      const n = neuralNodes[i];
      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(n.important ? 0.06 : 0.048, 16, 16),
        new THREE.MeshBasicMaterial({
          color: regionColors[n.region],
          transparent: true,
        }),
      );
      dot.position.copy(p);
      brain.add(dot);
      return dot;
    });

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let id = 0;
    let visible = true;
    let curPitch = 0.08;
    let curYaw = -1.15;
    let dx = 0;
    let dy = 0;
    let mx = 0;
    let my = 0;
    let drag: [number, number] | null = null;
    const worldV = new THREE.Vector3();
    const projV = new THREE.Vector3();

    const draw = (t = 0) => {
      cancelAnimationFrame(id);
      if (!drag) {
        dx *= 0.96;
        dy *= 0.96;
      }
      // Smoothly rotate brain to face the selected region/node (upright, never flipped back!)
      curPitch += (stateRef.current.targetPitch - curPitch) * 0.08;
      curYaw += (stateRef.current.targetYaw - curYaw) * 0.08;
      const sway = reduce || stateRef.current.hasFocus ? 0 : Math.sin(t / 5000) * 0.14;
      brain.rotation.set(
        THREE.MathUtils.clamp(curPitch + dx + my * 0.08, -0.45, 0.45),
        curYaw + dy + mx * 0.14 + sway,
        0,
      );
      const L = stateRef.current.lit;
      paths.forEach((p, i) => {
        const on = !L || (L.has(p.a) && L.has(p.b));
        (p.line.material as THREE.LineBasicMaterial).opacity = on ? (L ? 0.92 : 0.3) : 0.04;
        p.pulse.visible = on && !reduce && (Boolean(L) || i % 3 === 0);
        if (p.pulse.visible) {
          p.curve.getPoint((t / 2600 + i * 0.13) % 1, p.pulse.position);
        }
      });

      renderer.render(scene, cam);

      dots.forEach((dot, i) => {
        const n = neuralNodes[i];
        const on = !L || L.has(n.id);
        (dot.material as THREE.MeshBasicMaterial).opacity = on ? 1 : 0.18;
        dot.scale.setScalar(L && on ? 1.45 : 1);

        const tag = tagRefs.current[i];
        if (!tag) return;
        dot.getWorldPosition(worldV);
        const behind = worldV.z < -0.15;
        projV.copy(worldV).project(cam);
        tag.style.transform = `translate(${((projV.x + 1) / 2) * el.clientWidth}px, ${((1 - projV.y) / 2) * el.clientHeight}px) translate(-12px, -50%)`;
        tag.style.opacity = !on ? "0.2" : behind ? "0.45" : "1";
      });

      if (visible && !reduce) id = requestAnimationFrame(draw);
    };

    stateRef.current.redraw = () => {
      cam.position.z = (cam.aspect < 1 ? 7 : 5.2) / stateRef.current.zoom;
      draw(performance.now());
    };

    const size = () => {
      const w = Math.max(1, el.clientWidth);
      const h = Math.max(1, el.clientHeight);
      renderer.setSize(w, h);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
      stateRef.current.redraw();
    };

    const down = (e: PointerEvent) => {
      drag = [e.clientX, e.clientY];
      el.style.cursor = "grabbing";
    };
    const move = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
      if (drag) {
        dy += (e.clientX - drag[0]) * 0.008;
        if (e.pointerType === "mouse") dx += (e.clientY - drag[1]) * 0.006;
        drag = [e.clientX, e.clientY];
        if (reduce) draw(performance.now());
      }
    };
    const up = () => {
      drag = null;
      el.style.cursor = "grab";
    };

    renderer.domElement.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) stateRef.current.redraw();
      else cancelAnimationFrame(id);
    });
    const ro = new ResizeObserver(size);
    ro.observe(el);
    io.observe(el);

    return () => {
      cancelAnimationFrame(id);
      io.disconnect();
      ro.disconnect();
      renderer.domElement.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  const selectedNode = selectedId ? nodeMap.get(selectedId) ?? null : null;
  const connectedNodes = useMemo(() => {
    if (!selectedNode) return [];
    const nbs = getNeighbors(selectedNode.id);
    return neuralNodes.filter((n) => n.id !== selectedNode.id && nbs.has(n.id));
  }, [selectedNode]);

  const handleSelect = (id: string) => {
    setSelectedId((prev) => (prev === id ? null : id));
    setActiveRegion(null);
  };
  const handleRegion = (r: RegionId) => {
    setSelectedId(null);
    setHoveredId(null);
    setActiveRegion((prev) => (prev === r ? null : r));
  };
  const handleReset = () => {
    setSelectedId(null);
    setHoveredId(null);
    setActiveRegion(null);
  };

  return (
    <div className={`flex h-full w-full flex-col justify-between bg-transparent text-[#F2EFE8] ${className}`}>
      {/* Open Region Controls (no box, right-aligned on desktop) */}
      <div className="flex flex-wrap items-center gap-2 lg:justify-end lg:pr-6">
        {(Object.keys(regions) as RegionId[]).map((rk) => {
          const on = activeRegion === rk || selectedNode?.region === rk;
          const col = regionColors[rk];
          return (
            <button
              key={rk}
              type="button"
              aria-pressed={on}
              onClick={() => handleRegion(rk)}
              className="rounded-full border px-3 py-1.5 text-xs transition-colors"
              style={{
                borderColor: on ? col : "rgba(255,255,255,0.16)",
                color: on ? "#f4f1ea" : "#b8b5ad",
              }}
            >
              <span
                className="mr-1.5 inline-block h-2 w-2 rounded-full"
                style={{ background: col }}
              />
              {regions[rk].label}
            </button>
          );
        })}
        {(selectedId || activeRegion) && (
          <button
            type="button"
            onClick={handleReset}
            className="px-2.5 py-1.5 text-xs text-[#e6e2da] underline underline-offset-4"
          >
            Reset
          </button>
        )}
      </div>

      {/* Exact portfolio-F 3D Brain floating freely on rightmost side */}
      <div className="relative my-2 h-[54svh] min-h-[380px] w-full lg:h-[72svh]">
        <div
          ref={host}
          className="relative h-full w-full cursor-grab overflow-hidden after:flex after:h-full after:items-center after:justify-center after:text-sm after:text-[#9e9a92] after:content-[attr(data-fallback)]"
        >
          {neuralNodes.map((n, i) => {
            const isActive = lit?.has(n.id);
            const col = regionColors[n.region];
            return (
              <button
                key={n.id}
                ref={(el) => {
                  tagRefs.current[i] = el;
                }}
                type="button"
                aria-label={`${n.label} — ${n.role}`}
                onClick={() => handleSelect(n.id)}
                onPointerEnter={() => setHoveredId(n.id)}
                onPointerLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(n.id)}
                onBlur={() => setHoveredId(null)}
                className="group absolute left-0 top-0 flex items-center gap-2 p-2 text-xs"
              >
                <span
                  className="block h-3 w-3 rounded-full"
                  style={{
                    background: col,
                    boxShadow: `0 0 12px ${col}`,
                  }}
                />
                <span
                  className={`whitespace-nowrap rounded bg-[#05070d]/85 px-1.5 py-0.5 text-[10px] text-[#f4f5f7] group-hover:inline group-focus-visible:inline ${
                    lit ? (isActive ? "inline" : "hidden") : n.important ? "hidden sm:inline" : "hidden"
                  }`}
                >
                  {n.shortLabel || n.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Zoom Controls from portfolio-F */}
        <div className="absolute bottom-1 left-0 flex gap-2">
          {[
            ["+", 0.2, "Zoom in"],
            ["−", -0.2, "Zoom out"],
          ].map(([label, delta, aria]) => (
            <button
              key={label as string}
              type="button"
              aria-label={aria as string}
              onClick={() =>
                setZoom((z) => Math.min(1.6, Math.max(0.7, Number((z + (delta as number)).toFixed(2)))))
              }
              className="h-10 w-10 rounded-full border border-white/15 bg-transparent text-sm text-[#f4f1ea] transition-colors hover:border-white/40"
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Contextual Panel appears only when a node is selected */}
      {selectedNode && (
        <div className="mt-2 lg:mr-6">
          <BrainPanel
            node={selectedNode}
            connectedNodes={connectedNodes}
            onSelect={(id) => setSelectedId(id)}
            onReset={handleReset}
          />
        </div>
      )}
    </div>
  );
}
