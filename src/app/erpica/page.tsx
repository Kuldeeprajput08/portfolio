"use client";
import { useState } from "react";
import Link from "next/link";
import Lightbox from "@/components/navigation/Lightbox";
import { roles, flows, policyScopes, status, contribution } from "@/data/erpica";
import { assetPath } from "@/lib/basePath";

function Tabs<T extends string>({ items, value, set, dark = false }: { items: T[]; value: T; set: (v: T) => void; dark?: boolean }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((item) => {
        const active = item === value;
        return (
          <button
            key={item}
            type="button"
            aria-pressed={active}
            onClick={() => set(item)}
            className={`mono border px-3.5 py-2 text-[10px] uppercase tracking-[0.15em] transition-colors ${
              active
                ? "border-[#315bff] bg-[#315bff] text-white"
                : dark
                  ? "border-white/15 bg-[#151d30] text-[#c8ccd6] hover:border-[#6f91ff]"
                  : "border-[#d8d6ce] bg-[#faf9f5] text-[#292929] hover:border-[#315bff]"
            }`}
          >
            {item}
          </button>
        );
      })}
    </div>
  );
}

export default function ErpicaPage() {
  const [role, setRole] = useState<keyof typeof roles>("Employee");
  const [flow, setFlow] = useState<keyof typeof flows>("Attendance");
  const [step, setStep] = useState(0);
  const [scopeIdx, setScopeIdx] = useState(0);

  return (
    <>
      <Lightbox />
      <main>
        {/* Top Midnight Navy Header */}
        <section className="surface-navy swiss-grid-dark border-b border-white/10 px-6 py-16 sm:py-24">
          <div className="mx-auto max-w-[1320px]">
            <Link href="/" className="mono inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#6f91ff] hover:text-white">
              ← Back to Portfolio
            </Link>
            <div className="mono mt-10 flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.22em]">
              <span className="text-[#c8f169]">● Currently Under Development</span>
              <span className="text-white/25">/</span>
              <span className="text-[#9a9eaa]">Temflo Systems Private Limited</span>
            </div>
            <h1 className="display mt-4 text-[clamp(3.6rem,10vw,8rem)] font-medium uppercase leading-[0.88] text-[#f4f5f7]">
              Erpica
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#c8ccd6]">
              Configurable HRMS platform within a broader ERP initiative at Temflo Systems Private Limited, where I work as a Software Developer (joined 07 December 2026).
            </p>
          </div>
        </section>

        {/* Editorial Paper Contribution + Role Panels */}
        <section className="surface-paper border-b border-[#d8d6ce] px-6 py-20 sm:py-28">
          <div className="mx-auto max-w-[1320px]">
            <p className="mono text-[10px] uppercase tracking-[0.22em] text-[#315bff]">01 / My Contribution</p>
            <h2 className="display mt-2 mb-8 text-4xl font-medium uppercase sm:text-5xl">Architecture &amp; Specifications</h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {contribution.map((c) => (
                <li key={c} className="border border-[#d8d6ce] bg-[#faf9f5] p-5 text-sm leading-relaxed text-[#292929]">
                  {c}
                </li>
              ))}
            </ul>

            <p className="mono mt-24 text-[10px] uppercase tracking-[0.22em] text-[#315bff]">02 / Product Interfaces</p>
            <h2 className="display mt-2 mb-6 text-4xl font-medium uppercase sm:text-5xl">Three Role Experiences</h2>
            <Tabs items={Object.keys(roles) as (keyof typeof roles)[]} value={role} set={setRole} />
            <p className="my-4 text-sm text-[#4f4e4a]">{roles[role].note}</p>
            <div className="grid gap-6">
              {roles[role].shots.map((shot) => {
                const src = assetPath(`/erpica/${shot.file}`);
                return (
                  <figure key={shot.id} className="border border-[#d8d6ce] bg-[#faf9f5] p-3 sm:p-5">
                    <button
                      type="button"
                      onClick={() => dispatchEvent(new CustomEvent("open-lightbox", { detail: { src, alt: `Erpica ${role} screen`, caption: `Erpica · ${role} — ${shot.label}` } }))}
                      className="block w-full cursor-zoom-in text-left"
                    >
                      <img src={src} alt={`Erpica ${role} screen: ${shot.label}`} loading="lazy" className="raw-asset block h-auto w-full" />
                    </button>
                    <figcaption className="mono mt-3 border-t border-[#d8d6ce] pt-2.5 text-[10px] uppercase tracking-[0.18em] text-[#6e6d68]">
                      {role} · {shot.label} (Original unmodified screenshot · click to zoom)
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>

        {/* Midnight Navy Workflow + Policy Explorer */}
        <section className="surface-navy swiss-grid-dark border-b border-white/10 px-6 py-20 sm:py-28">
          <div className="mx-auto max-w-[1320px]">
            <p className="mono text-[10px] uppercase tracking-[0.22em] text-[#6f91ff]">03 / Illustrative Workflows</p>
            <h2 className="display mt-2 mb-6 text-4xl font-medium uppercase sm:text-5xl">Workflow Explorer</h2>
            <Tabs dark items={Object.keys(flows) as (keyof typeof flows)[]} value={flow} set={(v) => { setFlow(v); setStep(0); }} />
            <div className="mt-6 border border-white/15 bg-[#151d30] p-6">
              <ol className="flex flex-col gap-2 md:flex-row">
                {flows[flow].map(([name], i) => (
                  <li key={name} className="flex-1">
                    <button
                      type="button"
                      aria-pressed={i === step}
                      onClick={() => setStep(i)}
                      className={`h-full w-full border p-4 text-left transition-colors ${
                        i <= step ? "border-[#315bff] bg-[#315bff]/20 text-white" : "border-white/10 bg-[#101522] text-[#9a9eaa]"
                      }`}
                    >
                      <span className="mono text-[10px] text-[#6f91ff]">0{i + 1}</span>
                      <div className="mt-1 text-sm font-medium">{name}</div>
                    </button>
                  </li>
                ))}
              </ol>
              <p aria-live="polite" className="mt-6 text-base text-[#e0e3eb]">{flows[flow][step][1]}</p>
            </div>

            <p className="mono mt-20 text-[10px] uppercase tracking-[0.22em] text-[#6f91ff]">04 / Policy Specificity</p>
            <h2 className="display mt-2 mb-6 text-4xl font-medium uppercase sm:text-5xl">Scope Precedence</h2>
            <div className="border border-white/15 bg-[#151d30] p-6">
              <div className="flex flex-wrap gap-1.5">
                {policyScopes.map((p, i) => (
                  <button
                    key={p.scope}
                    type="button"
                    aria-pressed={i === scopeIdx}
                    onClick={() => setScopeIdx(i)}
                    className={`mono border px-3.5 py-2 text-[10px] uppercase tracking-[0.14em] ${
                      i === scopeIdx ? "border-[#c8f169] bg-[#c8f169]/15 text-[#c8f169]" : "border-white/15 bg-[#101522] text-[#c8ccd6]"
                    }`}
                  >
                    {i + 1}. {p.scope}
                  </button>
                ))}
              </div>
              <div className="mt-6 grid gap-6 border-t border-white/12 pt-5 sm:grid-cols-2">
                <div>
                  <p className="mono text-[10px] uppercase tracking-[0.18em] text-[#9a9eaa]">Illustrative Rule</p>
                  <p className="mt-1.5 text-sm text-[#f4f5f7]">{policyScopes[scopeIdx].example}</p>
                </div>
                <div>
                  <p className="mono text-[10px] uppercase tracking-[0.18em] text-[#9a9eaa]">Precedence</p>
                  <p className="mt-1.5 text-sm text-[#c8f169]">{policyScopes[scopeIdx].overrides}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Warm White Transparent Status Matrix */}
        <section className="surface-warm px-6 py-20 sm:py-28">
          <div className="mx-auto max-w-[1320px]">
            <p className="mono text-[10px] uppercase tracking-[0.22em] text-[#315bff]">05 / Implementation Transparency</p>
            <h2 className="display mt-2 mb-8 text-4xl font-medium uppercase sm:text-5xl">Where It Stands</h2>
            <div className="grid gap-4 md:grid-cols-3">
              {Object.entries(status).map(([title, list]) => (
                <div key={title} className="border border-[#d8d6ce] bg-[#f3f1ea] p-6">
                  <h3 className="mono mb-4 text-[10px] uppercase tracking-[0.18em] text-[#315bff]">{title}</h3>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-[#292929]">
                    {list.map((l) => (
                      <li key={l} className="flex gap-2">
                        <span className="text-[#315bff]">→</span>
                        <span>{l}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-14 border-t border-[#d8d6ce] pt-6">
              <Link href="/" className="mono text-xs uppercase tracking-[0.18em] text-[#315bff] underline underline-offset-4">
                ← Return to Portfolio
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
