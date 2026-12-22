"use client";
import { site } from "@/data/site";
import Brain from "../brain/Brain";
import LiquidMetalBg from "./LiquidMetalBg";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] overflow-hidden border-b border-[#3a3834] bg-[#0a0a0c] pt-20 text-[#F2EFE8]"
    >
      <LiquidMetalBg />
      <div className="relative z-10 grid min-h-[calc(100svh-5rem)] w-full items-center gap-10 px-6 py-10 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-4 lg:py-6 lg:pl-12 lg:pr-0 xl:pl-16">
        {/* LEFT: Editorial Introduction in pure neutrals */}
        <div className="flex flex-col justify-center">
          <div className="mono mb-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] uppercase tracking-[0.22em] text-[#9e9a92]">
            <span className="inline-flex items-center gap-2 text-[#F2EFE8]">
              <span className="h-1.5 w-1.5 bg-[#e6e2da]" aria-hidden />
              Software Developer
            </span>
            <span aria-hidden className="text-[#4a4844]">/</span>
            <span>Temflo Systems Pvt. Ltd.</span>
            <span aria-hidden className="text-[#4a4844]">/</span>
            <span>India</span>
          </div>

          <h1 className="display text-[clamp(2.5rem,5.4vw,4.8rem)] font-medium leading-[0.95] tracking-[-0.045em] text-[#F2EFE8]">
            Building systems.
            <br />
            <span className="text-[#a8a49b]">Connecting ideas.</span>
            <br />
            Engineering experiences.
          </h1>

          <div className="mt-7 border-t border-[#3a3834] pt-5">
            <p className="display text-lg font-medium text-[#F2EFE8]">{site.name}</p>
            <p className="mono mt-1 text-[10px] uppercase tracking-[0.16em] text-[#c8c4bc]">
              Full-Stack Developer / Software Developer
            </p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#9e9a92] sm:text-base">
              I build web applications, backend systems, and interconnected software experiences with a focus on practical engineering and thoughtful product development.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              data-magnetic
              className="mono inline-flex items-center gap-2.5 bg-[#F2EFE8] px-5 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-[#10100F] transition-colors hover:bg-[#d4d0c7]"
            >
              Explore Projects <span aria-hidden>→</span>
            </a>
            <button
              type="button"
              data-magnetic
              onClick={() => dispatchEvent(new Event("open-resume"))}
              className="mono border border-[#4a4844] px-5 py-3 text-[11px] uppercase tracking-[0.16em] text-[#F2EFE8] transition-colors hover:border-[#F2EFE8]"
            >
              View Resume
            </button>
            <a
              href="#contact"
              className="mono border border-[#3a3834] px-4 py-3 text-[11px] uppercase tracking-[0.16em] text-[#9e9a92] transition-colors hover:border-[#bdb9b0] hover:text-[#F2EFE8]"
            >
              Contact
            </a>
          </div>

          <div className="mono mt-7 flex items-center gap-6 text-[10px] uppercase tracking-[0.16em] text-[#9e9a92]">
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#F2EFE8]">
              GitHub ↗
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#F2EFE8]">
              LinkedIn ↗
            </a>
          </div>
        </div>

        {/* RIGHT: Rainbow portfolio-F 3D Brain floating directly on canvas — NO box */}
        <div className="w-full">
          <Brain />
        </div>
      </div>
    </section>
  );
}
