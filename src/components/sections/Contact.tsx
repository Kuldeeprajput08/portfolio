"use client";
import { useState } from "react";
import { site } from "@/data/site";
import { assetPath } from "@/lib/basePath";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard
      .writeText(site.email)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2600);
      })
      .catch(() => {});
  };

  return (
    <section
      id="contact"
      data-liquid-theme="paper"
      className="surface-paper swiss-grid-light px-6 pb-12 pt-24 sm:pt-32"
    >
      <div className="relative z-10 mx-auto max-w-[1440px]">
        <div className="mono mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#d8d6ce] pb-4 text-[10px] uppercase tracking-[0.22em] text-[#6e6d68]">
          <span className="flex items-center gap-3">
            <span className="font-medium text-[#315bff]">06</span>
            <span>Contact</span>
          </span>
          <span>Open to meaningful engineering conversations</span>
        </div>

        <h2 className="display max-w-5xl text-[clamp(2.8rem,7.2vw,6.4rem)] font-medium leading-[0.92] tracking-[-0.045em] text-[#151515]">
          Have an interesting system to{" "}
          <span className="text-[#315bff]">build?</span>
        </h2>

        <div className="mt-14 border-y border-[#151515] py-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <button
              type="button"
              onClick={copy}
              className="break-all text-left text-[clamp(1.2rem,3.2vw,2.6rem)] font-medium text-[#151515] transition-colors hover:text-[#315bff]"
            >
              {site.email}
            </button>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                data-magnetic
                onClick={copy}
                className="mono bg-[#315bff] px-5 py-3 text-[11px] uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#151515]"
              >
                {copied ? "Copied ✓" : "Copy Email"}
              </button>
              <a
                href={`mailto:${site.email}`}
                className="mono border border-[#151515] px-5 py-3 text-[11px] uppercase tracking-[0.16em] text-[#151515] transition-colors hover:border-[#315bff] hover:text-[#315bff]"
              >
                Open Email ↗
              </a>
            </div>
          </div>
          <p aria-live="polite" className="mono mt-3 text-[10px] uppercase tracking-[0.18em] text-[#6e6d68]">
            {copied ? "Email copied to clipboard." : "Click the address to copy."}
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-8 text-lg font-medium text-[#151515]">
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#315bff]">
            GitHub ↗
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#315bff]">
            LinkedIn ↗
          </a>
          <button
            type="button"
            onClick={() => dispatchEvent(new Event("open-resume"))}
            className="text-[#315bff] underline underline-offset-4 hover:text-[#151515]"
          >
            Preview Resume →
          </button>
          <a
            href={assetPath("/Kuldeep_Rajput_Resume.pdf?v=2")}
            download="Kuldeep_Rajput_Resume.pdf"
            className="mono border border-[#151515] px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-[#151515] transition-colors hover:bg-[#315bff] hover:border-[#315bff] hover:text-white"
          >
            Download PDF ↓
          </a>
        </div>

        <footer className="mono mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-[#d8d6ce] pt-6 pb-12 text-[10px] uppercase tracking-[0.18em] text-[#6e6d68] sm:pr-44 sm:pb-0">
          <span>© 2026 {site.name} · Editorial Futurism</span>
          <nav className="flex flex-wrap gap-5">
            <a href="#about" className="hover:text-[#151515]">About</a>
            <a href="#experience" className="hover:text-[#151515]">Experience</a>
            <a href="#projects" className="hover:text-[#151515]">Projects</a>
            <a href="#skills" className="hover:text-[#151515]">Skills</a>
            <a href="#top" className="text-[#315bff] hover:text-[#151515]">
              Back to top ↑
            </a>
          </nav>
        </footer>
      </div>
    </section>
  );
}
