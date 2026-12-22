"use client";
import { useMemo, useState } from "react";
import {
  projectFilters,
  resumeSkillIndex,
  skillEdges,
  skillNodes,
  type Maturity,
  type ProjectKey,
} from "@/data/skills";
import LiquidMetalBg from "../hero/LiquidMetalBg";

const maturityStyle: Record<Maturity, string> = {
  "Role / Work": "border-[#c8f169]/60 text-[#c8f169]",
  Projects: "border-[#315bff]/70 text-[#a9beff]",
  "Working Knowledge": "border-white/25 text-[#c8ccd6]",
};

export default function SkillMap() {
  const [selectedId, setSelectedId] = useState("rbac");
  const [project, setProject] = useState<ProjectKey>("ALL");

  const active = skillNodes.find((n) => n.id === selectedId) ?? skillNodes[0];

  const matchingIds = useMemo(() => {
    if (project === "ALL") return null;
    return new Set(skillNodes.filter((n) => n.projects.includes(project)).map((n) => n.id));
  }, [project]);

  const connected = useMemo(() => {
    const s = new Set<string>([active.id]);
    for (const [a, b] of skillEdges) {
      if (a === active.id) s.add(b);
      if (b === active.id) s.add(a);
    }
    return s;
  }, [active.id]);

  const selectProject = (key: ProjectKey) => {
    setProject(key);
    if (key !== "ALL") {
      const first = skillNodes.find((n) => n.projects.includes(key));
      if (first) setSelectedId(first.id);
    }
  };

  return (
    <section
      id="skills"
      className="surface-paper swiss-grid-light relative border-b border-[#d8d6ce] px-6 py-24 sm:py-32"
    >
      <LiquidMetalBg theme="paper" />
      <div className="relative z-10 mx-auto max-w-[1440px]">
        <div className="mono mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#d8d6ce] pb-4 text-[10px] uppercase tracking-[0.22em] text-[#6e6d68]">
          <span className="flex items-center gap-3">
            <span className="font-medium text-[#315bff]">04</span>
            <span>Skills — Engineering Craft &amp; Proof of Work</span>
          </span>
          <span>No arbitrary percentage bars · Backed by resume &amp; code</span>
        </div>

        <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <h2 className="display text-[clamp(2.4rem,5.5vw,4.8rem)] font-medium uppercase leading-[0.94] text-[#151515]">
            Proof over <span className="text-[#315bff]">labels.</span>
          </h2>
          <p className="max-w-md text-sm text-[#4f4e4a]">
            The hero brain maps the big picture. Below goes one level deeper — filter by project or click any capability to see real implementation evidence.
          </p>
        </div>

        {/* #2 Project / Company Filter Toggle */}
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <span className="mono mr-2 text-[10px] uppercase tracking-[0.18em] text-[#6e6d68]">
            Filter by work:
          </span>
          {projectFilters.map((pf) => {
            const on = project === pf.key;
            const count =
              pf.key === "ALL"
                ? skillNodes.length
                : skillNodes.filter((n) => n.projects.includes(pf.key as Exclude<ProjectKey, "ALL">)).length;
            return (
              <button
                key={pf.key}
                type="button"
                aria-pressed={on}
                onClick={() => selectProject(pf.key)}
                className={`mono inline-flex items-center gap-2 border px-3.5 py-2 text-[10px] uppercase tracking-[0.14em] transition-colors ${
                  on
                    ? "border-[#315bff] bg-[#315bff] text-white"
                    : "border-[#d8d6ce] bg-[#faf9f5] text-[#292929] hover:border-[#315bff]"
                }`}
              >
                <span>{pf.label}</span>
                <span className={`text-[9px] ${on ? "text-white/80" : "text-[#6e6d68]"}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Grid: Connected Craft Map + Proof-of-Work Inspector */}
        <div className="grid gap-6 lg:grid-cols-[1.52fr_0.98fr]">
          <div className="overflow-x-auto border border-[#d8d6ce] bg-[#faf9f5] p-3 sm:p-5">
            <svg
              viewBox="0 0 1000 540"
              role="img"
              aria-label="Interactive engineering capabilities map with project filter"
              className="h-auto w-full min-w-[680px]"
            >
              {skillEdges.map(([a, b]) => {
                const na = skillNodes.find((n) => n.id === a)!;
                const nb = skillNodes.find((n) => n.id === b)!;
                const litByNode =
                  connected.has(a) && connected.has(b) && (a === active.id || b === active.id);
                const litByProj = matchingIds !== null && matchingIds.has(a) && matchingIds.has(b);
                return (
                  <line
                    key={`${a}-${b}`}
                    x1={na.x}
                    y1={na.y}
                    x2={nb.x}
                    y2={nb.y}
                    stroke={litByNode ? "#315bff" : litByProj ? "#151515" : "#d0cdc3"}
                    strokeWidth={litByNode ? 2.2 : litByProj ? 1.5 : 1}
                    style={{ transition: "stroke 200ms ease" }}
                  />
                );
              })}

              {skillNodes.map((n) => {
                const isSel = n.id === active.id;
                const isConn = connected.has(n.id);
                const inProj = matchingIds === null || matchingIds.has(n.id);
                const opacity = isSel ? 1 : matchingIds ? (inProj ? 1 : 0.2) : isConn ? 1 : 0.65;

                return (
                  <g
                    key={n.id}
                    transform={`translate(${n.x},${n.y})`}
                    style={{ cursor: "pointer", opacity, transition: "opacity 220ms ease" }}
                    onClick={() => setSelectedId(n.id)}
                    role="button"
                    tabIndex={0}
                    aria-label={`${n.label} — ${n.maturity}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedId(n.id);
                      }
                    }}
                  >
                    {isSel && (
                      <circle
                        r="21"
                        fill="rgba(49,91,255,0.1)"
                        stroke="#315bff"
                        strokeWidth="1.2"
                        strokeDasharray="3 3"
                      />
                    )}
                    <rect
                      x="-6.5"
                      y="-6.5"
                      width="13"
                      height="13"
                      transform="rotate(45)"
                      fill={
                        isSel
                          ? "#315bff"
                          : matchingIds && inProj
                            ? "#151515"
                            : isConn
                              ? "#151515"
                              : "#faf9f5"
                      }
                      stroke={isSel ? "#315bff" : "#151515"}
                      strokeWidth="1.4"
                    />
                    <text
                      y="25"
                      textAnchor="middle"
                      fill={isSel ? "#315bff" : inProj ? "#151515" : "#6e6d68"}
                      stroke="#faf9f5"
                      strokeWidth="5"
                      paintOrder="stroke"
                      fontSize="11.5"
                      fontWeight={isSel ? "600" : "400"}
                      fontFamily="JetBrains Mono Variable, monospace"
                    >
                      {n.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* #1 Proof-of-Work Drawer + #3 Maturity Tag */}
          <aside
            aria-live="polite"
            className="flex flex-col justify-between border border-[#151515] bg-[#151515] p-7 text-[#f4f5f7]"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="mono text-[10px] uppercase tracking-[0.2em] text-[#6f91ff]">
                  {active.cat}
                </p>
                <span
                  className={`mono border px-2 py-0.5 text-[9px] uppercase tracking-[0.14em] ${maturityStyle[active.maturity]}`}
                >
                  {active.maturity}
                </span>
              </div>

              <h3 className="display mt-3 text-3xl font-medium">{active.label}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#c8ccd6]">{active.desc}</p>

              {/* Verified Proof of Work */}
              <div className="mt-6 border-l-2 border-[#c8f169] bg-white/[0.04] p-4">
                <p className="mono text-[9px] uppercase tracking-[0.2em] text-[#c8f169]">
                  Proof of Work (From Resume &amp; Code)
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#f4f5f7]">{active.proof}</p>
              </div>

              {active.snippet && (
                <pre className="mono mt-4 overflow-x-auto border border-white/10 bg-[#0d1017] p-3 text-[11px] text-[#a9beff]">
                  <code>{active.snippet}</code>
                </pre>
              )}

              <div className="mt-6 border-t border-white/15 pt-5">
                <p className="mono mb-2.5 text-[10px] uppercase tracking-[0.18em] text-[#9a9eaa]">
                  Related Capabilities
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {skillNodes
                    .filter((n) => n.id !== active.id && connected.has(n.id))
                    .map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => setSelectedId(n.id)}
                        className="mono border border-white/20 px-2.5 py-1 text-[10px] text-[#e0e3eb] transition-colors hover:border-[#315bff] hover:text-[#6f91ff]"
                      >
                        {n.label}
                      </button>
                    ))}
                </div>
              </div>
            </div>

            <div className="mt-7 border-t border-white/15 pt-4">
              <p className="mono mb-2 text-[10px] uppercase tracking-[0.18em] text-[#9a9eaa]">
                Where Used
              </p>
              {active.projects.length ? (
                <div className="flex flex-wrap gap-4">
                  {active.projects.map((p) => (
                    <a
                      key={p}
                      href={
                        p === "Erpica"
                          ? "/erpica"
                          : p === "Narba"
                            ? "#experience"
                            : `#${p.toLowerCase()}`
                      }
                      className="mono text-xs uppercase tracking-[0.14em] text-[#c8f169] underline underline-offset-4"
                    >
                      {p === "Narba" ? "Narba Consulting" : p} ↗
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-[#9a9eaa]">
                  {active.maturity === "Working Knowledge"
                    ? "Foundational / working knowledge (not tied to a showcased repo)."
                    : "Core practice"}
                </p>
              )}
            </div>
          </aside>
        </div>

        {/* #4 Scannable 6-Row Swiss Skills Index Table (matches Resume PDF exactly) */}
        <div className="mt-14 border-t border-[#151515]">
          <div className="mono flex items-center justify-between border-b border-[#d8d6ce] py-3 text-[10px] uppercase tracking-[0.2em] text-[#6e6d68]">
            <span>Complete Verified Technical Index</span>
            <span>Click any row to inspect proof</span>
          </div>
          {resumeSkillIndex.map((row) => {
            const isRowActive = active.cat === row.category;
            return (
              <button
                key={row.category}
                type="button"
                onClick={() => {
                  setProject("ALL");
                  setSelectedId(row.focusId);
                }}
                className={`grid w-full gap-2 border-b border-[#d8d6ce] py-4 text-left transition-colors sm:grid-cols-[14rem_1fr_auto] sm:items-baseline ${
                  isRowActive ? "bg-[#faf9f5] px-3" : "hover:bg-[#faf9f5]/70"
                }`}
              >
                <span className="mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#315bff]">
                  {row.category}
                </span>
                <span className="text-sm leading-relaxed text-[#292929]">{row.items}</span>
                <span className="mono hidden text-[10px] uppercase tracking-[0.16em] text-[#6e6d68] sm:inline">
                  Inspect →
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
