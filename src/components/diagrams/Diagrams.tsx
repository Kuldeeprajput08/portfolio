"use client";
import { useState } from "react";
import { diagrams } from "@/data/diagrams";
import LiquidMetalBg from "../hero/LiquidMetalBg";

export default function Diagrams() {
  const [diagIdx, setDiagIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const diag = diagrams[diagIdx];
  const step = diag.steps[stepIdx] ?? diag.steps[0];

  return (
    <section
      id="engineering"
      className="surface-navy swiss-grid-dark relative border-b border-white/10 px-6 py-24 sm:py-32"
    >
      <LiquidMetalBg theme="navy" />
      <div className="relative z-10 mx-auto max-w-[1440px]">
        <div className="mono mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-4 text-[10px] uppercase tracking-[0.22em] text-[#9a9eaa]">
          <span className="flex items-center gap-3">
            <span className="font-medium text-[#6f91ff]">05</span>
            <span>Engineering Visualizations</span>
          </span>
          <span className="text-[#c8f169]">{diag.label}</span>
        </div>

        <div className="mb-8 flex flex-col gap-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <h2 className="display text-[clamp(2.2rem,5vw,4.5rem)] font-medium uppercase leading-[0.94] text-[#f4f5f7]">
              System <span className="text-[#6f91ff]">architecture.</span>
            </h2>
            <p className="max-w-md text-sm text-[#9a9eaa]">{diag.subtitle}</p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {diagrams.map((d, i) => (
              <button
                key={d.id}
                type="button"
                aria-pressed={i === diagIdx}
                onClick={() => { setDiagIdx(i); setStepIdx(0); }}
                className={`mono whitespace-nowrap border px-3.5 py-2 text-[10px] uppercase tracking-[0.14em] transition-colors ${
                  i === diagIdx
                    ? "border-[#315bff] bg-[#315bff] text-white"
                    : "border-white/15 bg-[#151d30] text-[#b8bcc7] hover:border-[#6f91ff]"
                }`}
              >
                {d.title}
              </button>
            ))}
          </div>
        </div>

        <div className="border border-white/15 bg-[#151d30]/75 p-5 sm:p-8">
          <ol className="flex flex-col gap-2 lg:flex-row lg:items-stretch lg:gap-0">
            {diag.steps.map((st, i) => {
              const active = i === stepIdx;
              const passed = i < stepIdx;
              return (
                <li key={st.id} className="flex flex-1 flex-col lg:flex-row lg:items-center">
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => setStepIdx(i)}
                    className={`flex h-full w-full flex-col justify-between border p-3.5 text-left transition-colors ${
                      active
                        ? "border-[#315bff] bg-[#315bff]/20 text-white"
                        : passed
                          ? "border-[#6f91ff]/50 bg-[#101522] text-[#e0e3eb]"
                          : "border-white/10 bg-[#101522]/70 text-[#9a9eaa] hover:border-white/30"
                    }`}
                  >
                    <span className="mono text-[9px] uppercase tracking-[0.16em] text-[#6f91ff]">
                      0{i + 1} · {st.role}
                    </span>
                    <span className="mt-2.5 text-xs font-medium leading-snug">{st.label}</span>
                  </button>
                  {i < diag.steps.length - 1 && (
                    <span
                      aria-hidden
                      className={`mx-auto my-1 h-3 w-px shrink-0 lg:mx-1.5 lg:my-0 lg:h-px lg:w-3 ${
                        passed ? "bg-[#315bff]" : "bg-white/20"
                      }`}
                    />
                  )}
                </li>
              );
            })}
          </ol>

          <div aria-live="polite" className="mt-8 grid gap-6 border-t border-white/12 pt-6 lg:grid-cols-[1.4fr_0.6fr]">
            <div>
              <p className="mono text-[10px] uppercase tracking-[0.2em] text-[#c8f169]">
                Node 0{stepIdx + 1} · {step.role}
              </p>
              <h3 className="display mt-1 text-2xl text-[#f4f5f7]">{step.label}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#c8ccd6]">{step.detail}</p>
            </div>
            <div className="border-t border-white/12 pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
              <p className="mono mb-1.5 text-[10px] uppercase tracking-[0.18em] text-[#9a9eaa]">
                Output
              </p>
              <p className="mono text-sm text-[#6f91ff]">→ {step.output}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
