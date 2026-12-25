"use client";
import { useState } from "react";
import { assetPath } from "@/lib/basePath";

const shots = [
  ["dashboard", "Dashboard", "Study plan, subject progress, streak and overall progress.", 2880, 1520],
  ["tasks", "Tasks", "Tasks with priority, due date and subject, plus a plant that grows as you finish them.", 2880, 1440],
  ["progress", "Progress", "Task completion by subject and overall status.", 2880, 1440],
  ["achievements", "Achievements", "Ranks, badges and points, filtered by category.", 2880, 1440],
  ["login", "Login", "Email and password sign-in.", 2880, 1440],
] as const;

export default function PlanoraShots() {
  const [i, setI] = useState(0);
  const [id, label, note, w, h] = shots[i];
  const src = assetPath(`/planora/${id}.webp`);

  const zoom = () =>
    dispatchEvent(
      new CustomEvent("open-lightbox", {
        detail: { src, alt: `Planora ${label} screen`, caption: `Planora · ${label} (Original screenshot)` },
      }),
    );

  return (
    <div className="mt-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#d8d6ce] pb-4">
        <p className="mono text-[10px] uppercase tracking-[0.2em] text-[#6e6d68]">
          Original screenshots · Click image to zoom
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
                  : "border-[#d8d6ce] bg-[#faf9f5] text-[#292929] hover:border-[#315bff]"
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
        aria-label={`Zoom Planora ${label} screenshot`}
        className="mt-5 block w-full cursor-zoom-in border border-[#d8d6ce] bg-[#faf9f5] p-3 text-left transition-colors hover:border-[#315bff] sm:p-5"
      >
        <img
          src={src}
          width={w}
          height={h}
          loading="lazy"
          decoding="async"
          alt={`Planora ${label} screen`}
          className="raw-asset block h-auto w-full"
        />
      </button>

      <div aria-live="polite" className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-[#4f4e4a]">
        <p>
          <span className="mono mr-2 text-[10px] uppercase tracking-[0.16em] text-[#315bff]">
            {label} /
          </span>
          {note}
        </p>
        <button type="button" onClick={zoom} className="mono text-[10px] uppercase tracking-[0.16em] text-[#315bff] underline underline-offset-4">
          Inspect full size ↗
        </button>
      </div>
    </div>
  );
}
