"use client";
import { useEffect, useRef, useState } from "react";
import { resumeData } from "@/data/home";

export default function ResumeModal() {
  const dlg = useRef<HTMLDialogElement>(null);
  const [view, setView] = useState<"pdf" | "summary">("pdf");

  useEffect(() => {
    const open = () => {
      setView("pdf");
      if (dlg.current && !dlg.current.open) dlg.current.showModal();
    };
    window.addEventListener("open-resume", open);
    return () => window.removeEventListener("open-resume", open);
  }, []);

  return (
    <dialog
      id="resume-dialog"
      ref={dlg}
      aria-label="Resume of Kuldeep Rajput"
      onClick={(e) => e.target === dlg.current && dlg.current?.close()}
      className="m-auto w-[min(96vw,60rem)] max-h-[92svh] overflow-hidden border border-[#d8d6ce] bg-[#faf9f5] p-0 text-[#151515] backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-[#d8d6ce] bg-[#f3f1ea] px-5 py-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setView("pdf")}
            className={`mono border px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] ${
              view === "pdf"
                ? "border-[#151515] bg-[#151515] text-white"
                : "border-[#d8d6ce] bg-white text-[#292929]"
            }`}
          >
            Original PDF
          </button>
          <button
            type="button"
            onClick={() => setView("summary")}
            className={`mono border px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] ${
              view === "summary"
                ? "border-[#151515] bg-[#151515] text-white"
                : "border-[#d8d6ce] bg-white text-[#292929]"
            }`}
          >
            Text Summary
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={resumeData.pdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="mono border border-[#151515] px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-[#151515] hover:border-[#315bff] hover:text-[#315bff]"
          >
            Open Tab ↗
          </a>
          <a
            href={resumeData.pdfPath}
            download="Kuldeep_Rajput_Resume.pdf"
            className="mono bg-[#315bff] px-3.5 py-1.5 text-[10px] uppercase tracking-[0.14em] text-white hover:bg-[#151515]"
          >
            Download PDF ↓
          </a>
          <button
            type="button"
            onClick={() => dlg.current?.close()}
            className="mono border border-[#d8d6ce] px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-[#151515]"
          >
            Close ✕
          </button>
        </div>
      </div>

      {view === "pdf" ? (
        <div className="h-[80svh] w-full bg-[#e8e6de]">
          <iframe
            src={resumeData.pdfPath}
            title="Kuldeep Rajput Resume PDF"
            className="h-full w-full border-0"
          />
        </div>
      ) : (
        <div className="max-h-[80svh] space-y-7 overflow-y-auto p-7 sm:p-9">
          <header className="border-b border-[#151515] pb-5">
            <h2 className="display text-3xl font-medium uppercase tracking-tight sm:text-4xl">
              {resumeData.name}
            </h2>
            <p className="mt-1 text-sm font-medium text-[#315bff]">{resumeData.title}</p>
            <p className="mono mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[#6e6d68]">
              <span>{resumeData.phone}</span>
              <span>{resumeData.email}</span>
              <a href={resumeData.linkedin} target="_blank" rel="noopener noreferrer" className="underline">LinkedIn</a>
              <a href={resumeData.github} target="_blank" rel="noopener noreferrer" className="underline">GitHub</a>
            </p>
          </header>

          <section>
            <h3 className="mono mb-2 text-[10px] uppercase tracking-[0.22em] text-[#315bff]">Professional Summary</h3>
            <p className="text-sm leading-relaxed text-[#292929]">{resumeData.summary}</p>
          </section>

          <section>
            <h3 className="mono mb-3 text-[10px] uppercase tracking-[0.22em] text-[#315bff]">Technical Skills</h3>
            <dl className="grid gap-2 text-sm sm:grid-cols-2">
              {Object.entries(resumeData.skills).map(([k, v]) => (
                <div key={k} className="border border-[#d8d6ce] bg-[#f3f1ea] p-3">
                  <dt className="mono text-[10px] uppercase tracking-[0.16em] text-[#315bff]">{k}</dt>
                  <dd className="mt-1 text-xs leading-relaxed text-[#292929]">{v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <h3 className="mono mb-4 text-[10px] uppercase tracking-[0.22em] text-[#315bff]">Experience</h3>
            <div className="space-y-5">
              {resumeData.experience.map((e) => (
                <div key={e.company} className="border-l-2 border-[#315bff] pl-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-semibold text-[#151515]">
                      {e.role} — <span className="font-normal text-[#4f4e4a]">{e.company}</span>
                    </h4>
                    <span className="mono text-[11px] text-[#6e6d68]">{e.period}</span>
                  </div>
                  <p className="mt-0.5 text-xs italic text-[#6e6d68]">{e.subtitle}</p>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-[#292929]">
                    {e.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="mono mb-4 text-[10px] uppercase tracking-[0.22em] text-[#315bff]">Projects</h3>
            <div className="space-y-4">
              {resumeData.projects.map((p) => (
                <div key={p.name} className="border-l-2 border-[#151515] pl-4">
                  <h4 className="font-semibold text-[#151515]">{p.name}</h4>
                  <p className="mono text-[11px] text-[#6e6d68]">{p.stack}</p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-sm text-[#292929]">
                    {p.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="border-t border-[#d8d6ce] pt-4">
            <h3 className="mono mb-2 text-[10px] uppercase tracking-[0.22em] text-[#315bff]">Education</h3>
            <ul className="space-y-1 text-sm text-[#292929]">
              {resumeData.education.map((ed) => <li key={ed}>{ed}</li>)}
            </ul>
          </section>
        </div>
      )}
    </dialog>
  );
}
