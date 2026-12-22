"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { careerChapters } from "@/data/home";

export default function Experience() {
  const [activeIdx, setActiveIdx] = useState(careerChapters.length - 1); // Start on Present chapter
  const railRef = useRef<HTMLDivElement>(null);
  const chapter = careerChapters[activeIdx];

  const selectChapter = (idx: number) => {
    setActiveIdx(idx);
    const btn = railRef.current?.querySelectorAll<HTMLButtonElement>("[data-chapter]")[idx];
    btn?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  return (
    <section
      id="experience"
      data-liquid-theme="warm"
      className="surface-warm relative border-b border-[#d8d6ce] px-6 py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-[1440px]">
        {/* Header Row */}
        <div className="mono mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#d8d6ce] pb-4 text-[10px] uppercase tracking-[0.22em] text-[#6e6d68]">
          <span className="flex items-center gap-3">
            <span className="font-medium text-[#315bff]">02</span>
            <span>Experience — Career in Motion</span>
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={activeIdx === 0}
              onClick={() => selectChapter(Math.max(0, activeIdx - 1))}
              aria-label="Previous career chapter"
              className="border border-[#d8d6ce] px-3 py-1.5 text-[#151515] transition-colors hover:border-[#315bff] hover:text-[#315bff] disabled:opacity-35"
            >
              ← Prev
            </button>
            <span className="px-2 text-[#151515]">
              {chapter.num} / 0{careerChapters.length}
            </span>
            <button
              type="button"
              disabled={activeIdx === careerChapters.length - 1}
              onClick={() => selectChapter(Math.min(careerChapters.length - 1, activeIdx + 1))}
              aria-label="Next career chapter"
              className="border border-[#d8d6ce] px-3 py-1.5 text-[#151515] transition-colors hover:border-[#315bff] hover:text-[#315bff] disabled:opacity-35"
            >
              Next →
            </button>
          </div>
        </div>

        <h2 className="display mb-12 text-[clamp(2.4rem,5.5vw,5rem)] font-medium uppercase leading-[0.94] text-[#151515]">
          Career <span className="text-[#315bff]">in motion.</span>
        </h2>

        {/* Horizontal Explorable Chapter Rail */}
        <div
          ref={railRef}
          className="no-scrollbar relative mb-10 flex gap-0 overflow-x-auto border-y border-[#d8d6ce] pb-0"
        >
          {careerChapters.map((c, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={c.id}
                type="button"
                data-chapter
                aria-pressed={active}
                onClick={() => selectChapter(idx)}
                className={`group relative min-w-[230px] flex-1 border-r border-[#d8d6ce] p-5 text-left transition-colors last:border-r-0 sm:min-w-[250px] ${
                  active
                    ? "bg-[#101522] text-[#f4f5f7]"
                    : "bg-[#faf9f5] text-[#151515] hover:bg-[#f3f1ea]"
                }`}
              >
                <div className="mono flex items-center justify-between text-[10px] uppercase tracking-[0.18em]">
                  <span className={active ? "text-[#6f91ff]" : "text-[#315bff]"}>
                    CH. {c.num}
                  </span>
                  {c.current && (
                    <span className="inline-flex items-center gap-1.5 text-[#c8f169]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#c8f169]" aria-hidden />
                      Live
                    </span>
                  )}
                </div>

                <p className="display mt-4 text-xl font-medium leading-tight">
                  {c.period}
                </p>
                <p
                  className={`mt-1 text-xs ${
                    active ? "text-[#b8bcc7]" : "text-[#6e6d68]"
                  }`}
                >
                  {c.label}
                </p>

                {/* Active accent bar */}
                {active && (
                  <span
                    aria-hidden
                    className={`absolute inset-x-0 bottom-0 h-[3px] ${
                      c.current ? "bg-[#c8f169]" : "bg-[#315bff]"
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Chapter Detail Panel */}
        <AnimatePresence mode="wait">
          <motion.article
            key={chapter.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28 }}
            className="grid gap-10 border border-[#101522] bg-[#101522] p-6 text-[#f4f5f7] sm:p-10 lg:grid-cols-[0.9fr_1.1fr]"
          >
            <div>
              <div className="mono flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.2em]">
                <span className={chapter.current ? "text-[#c8f169]" : "text-[#6f91ff]"}>
                  Chapter {chapter.num} · {chapter.label}
                </span>
                <span className="text-[#9a9eaa]">
                  / {chapter.kind}
                </span>
              </div>

              <p className="display mt-5 text-[clamp(2.2rem,5vw,3.8rem)] font-medium leading-[0.95] text-[#f4f5f7]">
                {chapter.period}
              </p>

              <h3 className="mt-5 text-xl font-semibold sm:text-2xl">{chapter.title}</h3>
              <p className="mt-1 text-sm text-[#6f91ff]">
                {chapter.org}
              </p>

              {chapter.note && (
                <p className="mono mt-5 border-l-2 border-[#6f91ff] pl-3 text-[10px] leading-relaxed text-[#b8bcc7]">
                  {chapter.note}
                </p>
              )}
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <p className="text-base leading-relaxed text-[#c8ccd6]">
                  {chapter.summary}
                </p>
                <ul className="mt-6 space-y-2.5 text-sm">
                  {chapter.highlights.map((h) => (
                    <li key={h} className="flex gap-3">
                      <span
                        className={chapter.current ? "text-[#c8f169]" : "text-[#6f91ff]"}
                        aria-hidden
                      >
                        →
                      </span>
                      <span className="text-[#e0e3eb]">
                        {h}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
                <div className="flex flex-wrap gap-2">
                  {chapter.tech.map((t) => (
                    <span
                      key={t}
                      className="mono border border-white/20 px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-[#b8bcc7]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {chapter.link && (
                  <Link
                    href={chapter.link.href}
                    className={`mono text-xs uppercase tracking-[0.16em] underline underline-offset-4 ${
                      chapter.current ? "text-[#c8f169]" : "text-[#6f91ff]"
                    }`}
                  >
                    {chapter.link.label} ↗
                  </Link>
                )}
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
}
