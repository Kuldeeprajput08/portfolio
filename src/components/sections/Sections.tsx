"use client";
import { useState } from "react";
import Link from "next/link";
import { erpicaWorkflow, roles as erpicaRoles } from "@/data/erpica";
import { assetPath } from "@/lib/basePath";
import About from "./About";
import Experience from "../timeline/Experience";
import PlanoraShots from "./PlanoraShots";
import JobSurgeShots from "./JobSurgeShots";
import { PlannerDemo, JobDemo } from "./Demos";
import SkillMap from "../skills/SkillMap";
import Diagrams from "../diagrams/Diagrams";
import Contact from "./Contact";

export default function Sections() {
  const [erpStep, setErpStep] = useState(0);
  const [erpRole, setErpRole] = useState<keyof typeof erpicaRoles>("Employee");
  const curWf = erpicaWorkflow[erpStep];
  const curRole = erpicaRoles[erpRole];

  const zoomErp = () =>
    dispatchEvent(
      new CustomEvent("open-lightbox", {
        detail: {
          src: assetPath(`/erpica/${curRole.shots[0].file}`),
          alt: `Erpica ${erpRole} screen: ${curRole.shots[0].label}`,
          caption: `Erpica · ${erpRole} — ${curRole.shots[0].label} (Original screenshot)`,
        },
      }),
    );

  return (
    <>
      <About />
      <Experience />

      {/* ── PROJECT 01 · ERPICA (Midnight Navy Enterprise Showcase) ─────── */}
      <section
        id="projects"
        data-liquid-theme="navy"
        className="surface-navy swiss-grid-dark scroll-mt-16 border-b border-white/10 px-6 py-24 sm:py-32"
      >
        <div id="erpica" className="relative z-10 mx-auto max-w-[1440px]">
          <div className="mono mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-4 text-[10px] uppercase tracking-[0.22em] text-[#9a9eaa]">
            <span className="flex items-center gap-3">
              <span className="font-medium text-[#6f91ff]">03</span>
              <span>Selected Projects — Exhibition</span>
            </span>
            <span className="inline-flex items-center gap-2 text-[#c8f169]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c8f169]" aria-hidden />
              Featured · Currently Under Development
            </span>
          </div>

          <div className="grid items-start gap-12 lg:grid-cols-[0.82fr_1.18fr]">
            <div>
              <p className="mono text-[10px] uppercase tracking-[0.24em] text-[#6f91ff]">
                Project 01 / Enterprise Software · HRMS
              </p>
              <h2 className="display mt-3 text-[clamp(3.2rem,8vw,6.4rem)] font-medium uppercase leading-[0.88] text-[#f4f5f7]">
                Erpica
              </h2>
              <p className="mono mt-2 text-[11px] uppercase tracking-[0.18em] text-[#9a9eaa]">
                Temflo Systems Private Limited · Software Developer
              </p>
              <p className="mt-5 text-base leading-relaxed text-[#c8ccd6]">
                An HRMS application being developed within a broader enterprise ERP initiative — focused on interconnected HR workflows, configurable policies, attendance, leave administration and organizational operations.
              </p>

              {/* Status clarity */}
              <div className="mt-6 flex flex-wrap gap-2 text-[10px]">
                <span className="mono border border-[#c8f169]/50 px-2.5 py-1 uppercase tracking-[0.14em] text-[#c8f169]">
                  In Development
                </span>
                <span className="mono border border-white/15 px-2.5 py-1 uppercase tracking-[0.14em] text-[#9a9eaa]">
                  24 Schema Specs Designed
                </span>
                <span className="mono border border-white/15 px-2.5 py-1 uppercase tracking-[0.14em] text-[#9a9eaa]">
                  Not a Complete Payroll Engine
                </span>
              </div>

              {/* Role selector */}
              <div className="mt-8">
                <p className="mono mb-2.5 text-[10px] uppercase tracking-[0.2em] text-[#9a9eaa]">
                  Preview role interface (unmodified screenshots)
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {(Object.keys(erpicaRoles) as (keyof typeof erpicaRoles)[]).map((r) => (
                    <button
                      key={r}
                      type="button"
                      aria-pressed={erpRole === r}
                      onClick={() => setErpRole(r)}
                      className={`mono border px-3.5 py-2 text-[10px] uppercase tracking-[0.15em] transition-colors ${
                        erpRole === r
                          ? "border-[#315bff] bg-[#315bff] text-white"
                          : "border-white/15 text-[#c8ccd6] hover:border-[#6f91ff]"
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
                <p className="mt-2.5 text-xs text-[#9a9eaa]">{curRole.note}</p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/erpica"
                  data-magnetic
                  className="mono inline-flex items-center gap-2.5 bg-[#315bff] px-6 py-3 text-[11px] uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#4b70ff]"
                >
                  Open Case Study <span>→</span>
                </Link>
              </div>
            </div>

            {/* Large unmodified screenshot with zoom */}
            <div>
              <button
                type="button"
                onClick={zoomErp}
                aria-label={`Zoom Erpica ${erpRole} screenshot`}
                className="block w-full cursor-zoom-in border border-white/15 bg-[#151d30] p-3 text-left transition-colors hover:border-[#315bff] sm:p-5"
              >
                <img
                  src={assetPath(`/erpica/${curRole.shots[0].file}`)}
                  alt={`Erpica ${erpRole} screen: ${curRole.shots[0].label}`}
                  loading="lazy"
                  decoding="async"
                  className="raw-asset block h-auto w-full"
                />
              </button>
              <div className="mono mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.18em] text-[#9a9eaa]">
                <span>{erpRole} Panel · {curRole.shots[0].label}</span>
                <button type="button" onClick={zoomErp} className="text-[#6f91ff] underline underline-offset-4">
                  Click to zoom ↗
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Erpica Workflow Explorer */}
          <div className="mt-14 border border-white/15 bg-[#151d30]/70 p-6 sm:p-8">
            <div className="mono mb-5 flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.2em]">
              <span className="text-[#6f91ff]">Interactive Workflow Explorer · Illustrative</span>
              <span className="text-[#9a9eaa]">Select a node to inspect status &amp; role</span>
            </div>

            <div className="grid gap-2 md:grid-cols-3 lg:grid-cols-6">
              {erpicaWorkflow.map((node, i) => {
                const active = i === erpStep;
                return (
                  <button
                    key={node.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setErpStep(i)}
                    className={`border p-3.5 text-left transition-colors ${
                      active
                        ? "border-[#315bff] bg-[#315bff]/20 text-white"
                        : "border-white/10 bg-[#101522] text-[#b8bcc7] hover:border-white/30"
                    }`}
                  >
                    <span className="mono text-[9px] text-[#6f91ff]">0{i + 1}</span>
                    <div className="mt-1 text-xs font-medium leading-snug">{node.label}</div>
                    <div className="mono mt-2 text-[8px] uppercase tracking-[0.14em] text-[#9a9eaa]">
                      {node.state}
                    </div>
                  </button>
                );
              })}
            </div>

            <div aria-live="polite" className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5">
              <div>
                <p className="mono text-[10px] uppercase tracking-[0.2em] text-[#c8f169]">
                  {curWf.state}
                </p>
                <p className="mt-1 text-sm text-[#e0e3eb] sm:text-base">{curWf.detail}</p>
              </div>
              <Link href="/erpica" className="mono text-xs uppercase tracking-[0.16em] text-[#6f91ff] underline underline-offset-4">
                Full status matrix →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROJECT 02 · PLANORA (Editorial Paper Productivity Space) ───── */}
      <section
        id="planora"
        data-liquid-theme="paper"
        className="surface-paper swiss-grid-light scroll-mt-16 border-b border-[#d8d6ce] px-6 py-24 sm:py-32"
      >
        <div className="relative z-10 mx-auto max-w-[1440px]">
          <div className="grid items-end gap-10 border-b border-[#d8d6ce] pb-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="mono text-[10px] uppercase tracking-[0.24em] text-[#315bff]">
                Project 02 / Smart Study Planner · Productivity · AI
              </p>
              <h2 className="display mt-3 text-[clamp(3.2rem,8vw,6.2rem)] font-medium uppercase leading-[0.88] text-[#151515]">
                Planora
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#292929]">
                A smart study planning application for organizing subjects, tasks, calendar, Pomodoro sessions, analytics and achievements — with an AI mentor powered by Google Gemini API and a layered MVC backend.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["React", "Node.js", "Express", "MongoDB", "JWT", "Gemini API"].map((t) => (
                  <span key={t} className="mono border border-[#d8d6ce] bg-[#faf9f5] px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-[#292929]">
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="https://planora-studyplanner.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-magnetic
                  className="mono bg-[#151515] px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#315bff]"
                >
                  Live Website ↗
                </a>
                <a
                  href="https://github.com/Kuldeeprajput08/study-planner"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono border border-[#151515] px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] text-[#151515] transition-colors hover:border-[#315bff] hover:text-[#315bff]"
                >
                  GitHub ↗
                </a>
              </div>
            </div>

            <dl className="grid grid-cols-3 gap-4 border-l border-[#d8d6ce] pl-0 lg:pl-8">
              {[
                ["12", "React pages"],
                ["25", "REST endpoints"],
                ["6", "MongoDB models"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dd className="display text-4xl font-medium text-[#315bff] sm:text-5xl">{n}</dd>
                  <dt className="mono mt-1 text-[10px] uppercase tracking-[0.14em] text-[#6e6d68]">
                    {l}
                  </dt>
                </div>
              ))}
            </dl>
          </div>

          <PlanoraShots />
          <PlannerDemo />
        </div>
      </section>

      {/* ── PROJECT 03 · JOBSURGE (Deep Navy Intelligence Space) ────────── */}
      <section
        id="jobsurge"
        data-liquid-theme="deep"
        className="surface-deep swiss-grid-dark scroll-mt-16 border-b border-white/10 px-6 py-24 sm:py-32"
      >
        <div className="relative z-10 mx-auto max-w-[1440px]">
          <div className="grid items-end gap-10 border-b border-white/12 pb-10 lg:grid-cols-[0.85fr_1.15fr]">
            <dl className="order-2 grid grid-cols-2 gap-6 lg:order-1">
              {[
                ["10", "Provider registry"],
                ["3-tier", "Deduplication"],
              ].map(([n, l]) => (
                <div key={l} className="border border-white/12 bg-[#101522] p-5">
                  <dd className="display text-5xl font-medium text-[#6f91ff] sm:text-6xl">{n}</dd>
                  <dt className="mono mt-1.5 text-[10px] uppercase tracking-[0.14em] text-[#9a9eaa]">
                    {l}
                  </dt>
                </div>
              ))}
            </dl>

            <div className="order-1 lg:order-2 lg:text-right">
              <p className="mono text-[10px] uppercase tracking-[0.24em] text-[#c8f169]">
                Project 03 / AI-Assisted Job Intelligence Platform
              </p>
              <h2 className="display mt-3 text-[clamp(3.2rem,8vw,6.2rem)] font-medium uppercase leading-[0.88] text-[#f4f5f7]">
                JobSurge
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#c8ccd6] lg:ml-auto lg:max-w-2xl">
                Aggregates job opportunities across multiple APIs, RSS feeds and portals with normalization, three-tier deduplication, match scoring and Claude-assisted resume tailoring. Redirects users directly to destination sites — it does not automatically apply.
              </p>
              <div className="mt-5 flex flex-wrap gap-2 lg:justify-end">
                {["JavaScript", "Node.js", "Express", "REST APIs", "Claude API", "Google OAuth2", "Jest"].map((t) => (
                  <span key={t} className="mono border border-white/15 bg-[#101522] px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-[#c8ccd6]">
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap gap-3 lg:justify-end">
                <a
                  href="https://github.com/Kuldeeprajput08/jobSurge"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-magnetic
                  className="mono bg-[#315bff] px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#4b70ff]"
                >
                  View GitHub Repository ↗
                </a>
              </div>
            </div>
          </div>

          <JobSurgeShots />
          <JobDemo />
        </div>
      </section>

      <SkillMap />
      <Diagrams />
      <Contact />
    </>
  );
}
