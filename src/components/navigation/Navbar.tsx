"use client";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { assetPath } from "@/lib/basePath";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("top");

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("section[id]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-42% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const openResume = () => {
    setOpen(false);
    dispatchEvent(new Event("open-resume"));
  };

  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-white/10 bg-[#101522]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-2.5 sm:px-6 sm:py-3">
        <a href="#top" className="group flex shrink-0 items-center gap-2.5 text-[#f4f5f7] sm:gap-3">
          <img
            src={assetPath("/kuldeep-avatar.jpg")}
            alt="Kuldeep Rajput"
            width={192}
            height={192}
            decoding="async"
            className="h-8 w-8 shrink-0 rounded-full object-cover object-top ring-1 ring-white/25 transition-all duration-300 group-hover:ring-[#c8f169]/75 sm:h-9 sm:w-9"
          />
          <span className="display text-xs font-semibold uppercase tracking-[0.14em] sm:text-sm sm:tracking-[0.16em]">
            {site.name}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {site.nav.map((item) => {
            const isAct = active === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isAct ? "location" : undefined}
                className={`mono relative py-1 text-[10px] uppercase tracking-[0.18em] transition-colors ${
                  isAct ? "text-[#f4f5f7]" : "text-[#9a9eaa] hover:text-[#f4f5f7]"
                }`}
              >
                {item.label}
                {isAct && <span aria-hidden className="absolute inset-x-0 -bottom-1 h-[2px] bg-[#315bff]" />}
              </a>
            );
          })}
          <button
            type="button"
            onClick={openResume}
            className="mono border border-[#315bff] px-3.5 py-1.5 text-[10px] uppercase tracking-[0.16em] text-[#f4f5f7] transition-colors hover:bg-[#315bff]"
          >
            Resume
          </button>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => dispatchEvent(new Event("open-palette"))}
            className="mono border border-white/15 px-2.5 py-1.5 text-[10px] text-[#9a9eaa]"
          >
            ⌘K
          </button>
          <button
            type="button"
            aria-expanded={open}
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="mono border border-white/25 px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-[#f4f5f7]"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile navigation" className="border-t border-white/10 bg-[#101522] px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            {site.nav.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`mono py-2 text-xs uppercase tracking-[0.18em] ${
                  active === item.id ? "text-[#6f91ff]" : "text-[#9a9eaa]"
                }`}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={openResume}
              className="mono mt-2 w-fit border border-[#315bff] px-4 py-2 text-xs uppercase tracking-[0.16em] text-[#f4f5f7]"
            >
              Resume
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
