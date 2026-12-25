"use client";
import { useState } from "react";
import { assetPath } from "@/lib/basePath";

const shots = [
  ["feed", "Job Feed", "Aggregated roles ranked by match score, Skills Radar tags, platform filters and live feed badge.", 1280, 800],
  ["tailoring", "AI Tailoring", "Example tailored summary, cover letter preview and .docx export for a matched role (sample data).", 1280, 800],
  ["platforms", "Source Setup", "Onboarding step choosing between Indian government portals, corporate boards and global remote feeds.", 1280, 800],
  ["resume", "Resume Setup", "Base resume upload (.pdf, .docx, .txt) with extracted skills, summary and experience highlights.", 1280, 800],
  ["docs", "Docs", "Built-in developer documentation covering architecture, provider registry, API endpoints and AI flow.", 1280, 800],
] as const;

export default function JobSurgeShots() {
  const [i, setI] = useState(0);
  const [id, label, note, w, h] = shots[i];
  const src = assetPath(`/jobsurge/${id}.webp`);

  const zoom = () =>
    dispatchEvent(
      new CustomEvent("open-lightbox", {
        detail: { src, alt: `JobSurge ${label} screen`, caption: `JobSurge · ${label} (Original screenshot)` },
      }),
    );

  return (
    <div className="mt-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4">
        <p className="mono text-[10px] uppercase tracking-[0.2em] text-[#9a9eaa]">
          Original screenshots · Sample data · Click image to zoom
        </p>
        <div className="flex flex-wrap gap-1.5">
          {shots.map(([k, name], j) => (
            <button
              key={k}
              type="button"
              aria-pressed={j === i}
              onClick={() => setI(j)}
              className={`mono border px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] transition-colors ${
                j === i
                  ? "border-[#315bff] bg-[#315bff] text-white"
                  : "border-white/15 bg-[#101522] text-[#c8ccd6] hover:border-[#6f91ff]"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={zoom}
        aria-label={`Zoom JobSurge ${label} screenshot`}
        className="mt-5 block w-full cursor-zoom-in border border-white/15 bg-[#101522] p-3 text-left transition-colors hover:border-[#6f91ff] sm:p-5"
      >
        <img
          src={src}
          width={w}
          height={h}
          loading="lazy"
          decoding="async"
          alt={`JobSurge ${label} screen`}
          className="raw-asset block h-auto w-full"
        />
      </button>

      <div aria-live="polite" className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-[#b8bcc7]">
        <p>
          <span className="mono mr-2 text-[10px] uppercase tracking-[0.16em] text-[#6f91ff]">
            {label} /
          </span>
          {note}
        </p>
        <button type="button" onClick={zoom} className="mono text-[10px] uppercase tracking-[0.16em] text-[#6f91ff] underline underline-offset-4">
          Inspect full size ↗
        </button>
      </div>
    </div>
  );
}
