"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";

type Cmd = { name: string; desc: string; run: () => void };

export default function Interactions() {
  const dlg = useRef<HTMLDialogElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);

  const go = (href: string) => {
    dlg.current?.close();
    if (href.startsWith("http")) { window.open(href, "_blank", "noopener,noreferrer"); return; }
    if (href.startsWith("/")) { window.location.assign(href); return; }
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    else window.location.assign(`/${href}`);
  };

  const cmds: Cmd[] = [
    { name: "About", desc: "Editorial portrait & background", run: () => go("#about") },
    { name: "Experience", desc: "Horizontal Career in Motion timeline", run: () => go("#experience") },
    { name: "Projects", desc: "Erpica, Planora & JobSurge exhibition", run: () => go("#projects") },
    { name: "Erpica", desc: "Open Erpica HRMS case study", run: () => go("/erpica") },
    { name: "Planora", desc: "Smart study planner & demo", run: () => go("#planora") },
    { name: "JobSurge", desc: "Job intelligence platform & demo", run: () => go("#jobsurge") },
    { name: "Skills", desc: "Interactive technical ecosystem", run: () => go("#skills") },
    { name: "Architecture", desc: "Interactive system diagrams", run: () => go("#engineering") },
    { name: "Contact", desc: "Email, GitHub & LinkedIn", run: () => go("#contact") },
    { name: "Resume", desc: "View / print verified summary", run: () => { dlg.current?.close(); dispatchEvent(new Event("open-resume")); } },
    { name: "GitHub", desc: "github.com/Kuldeeprajput08", run: () => go(site.github) },
    { name: "LinkedIn", desc: "linkedin.com/in/kuldeep-rajput08", run: () => go(site.linkedin) },
  ];

  const list = cmds.filter(
    (c) => c.name.toLowerCase().includes(q.trim().toLowerCase()) || c.desc.toLowerCase().includes(q.trim().toLowerCase()),
  );

  const open = () => {
    setQ("");
    setSel(0);
    if (dlg.current && !dlg.current.open) dlg.current.showModal();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); open(); }
    };
    const onScroll = () => {
      if (!bar.current) return;
      const total = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      bar.current.style.transform = `scaleX(${window.scrollY / total})`;
    };
    const fine = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches;
    let mag: HTMLElement | null = null;
    const onMove = (e: PointerEvent) => {
      if (!fine) return;
      const target = (e.target as HTMLElement).closest<HTMLElement>("[data-magnetic]");
      if (mag && mag !== target) mag.style.transform = "";
      mag = target;
      if (mag) {
        const r = mag.getBoundingClientRect();
        mag.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.12}px, ${(e.clientY - r.top - r.height / 2) * 0.16}px)`;
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", open);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", open);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <>
      <div
        ref={bar}
        aria-hidden
        className="no-print fixed left-0 top-0 z-40 h-[2px] w-full origin-left scale-x-0 bg-[#315bff]"
      />

      <button
        type="button"
        onClick={open}
        className="no-print mono fixed bottom-5 right-5 z-30 hidden border border-white/20 bg-[#101522]/92 px-3.5 py-2 text-[10px] uppercase tracking-[0.16em] text-[#f4f5f7] backdrop-blur transition-colors hover:border-[#315bff] hover:text-[#6f91ff] lg:inline-block"
      >
        Search ⌘K
      </button>

      <dialog
        ref={dlg}
        aria-label="Command palette"
        onClick={(e) => e.target === dlg.current && dlg.current?.close()}
        className="no-print m-auto w-[min(92vw,34rem)] border border-white/15 bg-[#101522] p-0 text-[#f4f5f7] backdrop:bg-black/75 backdrop:backdrop-blur-sm"
      >
        <div className="mono flex items-center justify-between border-b border-white/12 px-4 py-3 text-[10px] uppercase tracking-[0.2em]">
          <span className="text-[#6f91ff]">Command Palette</span>
          <button type="button" onClick={() => dlg.current?.close()} className="text-[#9a9eaa] hover:text-white">
            Esc
          </button>
        </div>
        <input
          autoFocus
          aria-label="Search commands"
          value={q}
          placeholder="Type a destination (Erpica, Planora, JobSurge, Skills…)"
          onChange={(e) => { setQ(e.target.value); setSel(0); }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              if (!list.length) return;
              setSel((p) => (p + (e.key === "ArrowDown" ? 1 : -1) + list.length) % list.length);
            }
            if (e.key === "Enter" && list[sel]) list[sel].run();
          }}
          className="mono w-full border-b border-white/12 bg-transparent px-4 py-3.5 text-sm text-[#f4f5f7] outline-none placeholder:text-[#9a9eaa]"
        />
        <div className="max-h-80 overflow-y-auto p-2">
          {list.length ? (
            list.map((c, idx) => (
              <button
                key={c.name}
                type="button"
                onClick={c.run}
                className={`flex w-full items-center justify-between border-l-2 px-3 py-2.5 text-left transition-colors ${
                  idx === sel
                    ? "border-[#c8f169] bg-[#315bff]/20 text-white"
                    : "border-transparent text-[#c8ccd6] hover:bg-white/5"
                }`}
              >
                <span className="mono text-xs uppercase tracking-[0.14em]">{c.name}</span>
                <span className="text-xs text-[#9a9eaa]">{c.desc}</span>
              </button>
            ))
          ) : (
            <p className="mono p-4 text-xs text-[#9a9eaa]">No matching command.</p>
          )}
        </div>
      </dialog>
    </>
  );
}
