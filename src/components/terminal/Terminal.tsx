"use client";
import { useEffect, useRef, useState } from "react";
import { careerChapters, resumeData } from "@/data/home";
import { skillNodes } from "@/data/skills";
import { site } from "@/data/site";

const responses: Record<string, string> = {
  help: "Commands: about · experience · projects · skills · contact · github · linkedin · clear",
  about: resumeData.summary,
  experience: careerChapters.map((c) => `${c.num}. ${c.period} — ${c.title} (${c.org})`).join("\n"),
  projects: [
    "01. Erpica — HRMS in development at Temflo Systems Private Limited (/erpica)",
    "02. Planora — Smart study planner (https://planora-studyplanner.vercel.app/)",
    "03. JobSurge — Job intelligence platform (https://github.com/Kuldeeprajput08/jobSurge)",
  ].join("\n"),
  skills: skillNodes.map((s) => `${s.label} (${s.cat})`).join(" · "),
  contact: `${site.email}\n${site.github}\n${site.linkedin}`,
  github: site.github,
  linkedin: site.linkedin,
};

type Line = { cmd?: string; text: string };

export default function Terminal() {
  const dlg = useRef<HTMLDialogElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [log, setLog] = useState<Line[]>([{ text: "Editorial Futurism Console — type `help`." }]);
  const [val, setVal] = useState("");
  const [hist, setHist] = useState<string[]>([]);
  const [hi, setHi] = useState(-1);

  useEffect(() => {
    const open = () => { if (dlg.current && !dlg.current.open) dlg.current.showModal(); input.current?.focus(); };
    window.addEventListener("open-terminal", open);
    return () => window.removeEventListener("open-terminal", open);
  }, []);

  useEffect(() => { box.current?.scrollTo(0, box.current.scrollHeight); }, [log]);

  const run = (raw: string) => {
    const c = raw.trim().toLowerCase();
    if (!c) return;
    setHist((p) => [c, ...p]); setHi(-1);
    if (c === "clear") return setLog([]);
    setLog((p) => [...p, { cmd: c, text: Object.hasOwn(responses, c) ? responses[c] : `Unknown command: ${c}` }]);
  };

  return (
    <dialog
      ref={dlg}
      aria-label="Developer terminal"
      onClick={(e) => e.target === dlg.current && dlg.current?.close()}
      className="mono m-auto w-[min(94vw,46rem)] border border-white/15 bg-[#101522] p-0 text-[#f4f5f7] backdrop:bg-black/75"
    >
      <div className="flex items-center justify-between border-b border-white/12 px-4 py-2.5 text-[10px] uppercase tracking-[0.18em] text-[#9a9eaa]">
        <span className="text-[#6f91ff]">kuldeep@editorial-futurism</span>
        <button type="button" onClick={() => dlg.current?.close()}>Close ✕</button>
      </div>
      <div ref={box} aria-live="polite" className="h-[48svh] overflow-y-auto p-4 text-xs leading-relaxed sm:text-sm">
        {log.map((l, i) => (
          <div key={i} className="mb-3 whitespace-pre-wrap">
            {l.cmd && <div className="text-[#c8f169]">$ {l.cmd}</div>}
            <div className="text-[#c8ccd6]">{l.text}</div>
          </div>
        ))}
      </div>
      <label className="flex gap-2 border-t border-white/12 px-4 py-3 text-sm">
        <span className="text-[#c8f169]">$</span>
        <input
          ref={input}
          value={val}
          autoCapitalize="none"
          autoComplete="off"
          spellCheck={false}
          onChange={(e) => setVal(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") { run(val); setVal(""); }
            if (e.key === "ArrowUp") { e.preventDefault(); const n = Math.min(hi + 1, hist.length - 1); setHi(n); setVal(hist[n] ?? ""); }
            if (e.key === "ArrowDown") { e.preventDefault(); const n = Math.max(hi - 1, -1); setHi(n); setVal(n < 0 ? "" : hist[n]); }
          }}
          className="w-full bg-transparent text-[#f4f5f7] outline-none"
        />
      </label>
    </dialog>
  );
}
