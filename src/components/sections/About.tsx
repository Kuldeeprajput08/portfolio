"use client";
import { motion } from "framer-motion";
import { assetPath } from "@/lib/basePath";

export default function About() {
  return (
    <section
      id="about"
      data-liquid-theme="paper"
      className="surface-paper relative border-b border-[#d8d6ce] px-6 py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-[1440px]">
        {/* Section index row */}
        <div className="mono mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-[#d8d6ce] pb-4 text-[10px] uppercase tracking-[0.22em] text-[#6e6d68]">
          <span className="flex items-center gap-3">
            <span className="text-[#315bff] font-medium">01</span>
            <span>About — The Person Behind the Systems</span>
          </span>
          <span>CCS University · Temflo Systems · India</span>
        </div>

        {/* Asymmetrical Editorial Layout — Typography dominates, Portrait is restrained (240–280px desktop) */}
        <div className="grid items-start gap-12 lg:grid-cols-[280px_1fr] lg:gap-16 xl:grid-cols-[300px_1fr] xl:gap-20">
          {/* Compact Editorial Portrait */}
          <motion.figure
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            className="w-[175px] sm:w-[220px] lg:w-[260px] max-w-[320px]"
          >
            <div className="border border-[#d8d6ce] bg-[#faf9f5] p-2">
              <img
                src={assetPath("/kuldeep-portrait.jpg?v=2")}
                alt="Portrait of Kuldeep Rajput"
                loading="lazy"
                decoding="async"
                className="raw-asset block h-auto w-full"
              />
            </div>
            <figcaption className="mono mt-3 flex items-center justify-between border-t border-[#d8d6ce] pt-2 text-[9px] uppercase tracking-[0.18em] text-[#6e6d68]">
              <span className="text-[#151515]">Kuldeep Rajput</span>
              <span>India</span>
            </figcaption>
          </motion.figure>

          {/* Dominant Swiss Editorial Introduction */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7 }}
              className="display max-w-4xl text-[clamp(2.2rem,5vw,4.6rem)] font-medium leading-[0.98] tracking-[-0.04em] text-[#151515]"
            >
              Practical engineering, shaped by{" "}
              <span className="text-[#315bff]">structure</span> and discipline.
            </motion.h2>

            <div className="mt-10 grid max-w-4xl gap-8 border-t border-[#d8d6ce] pt-8 md:grid-cols-2">
              <p className="text-base font-medium leading-relaxed text-[#0f0f0f]">
                I am Kuldeep Rajput, a software developer interested in building practical web applications, reliable backend systems, and interconnected software experiences.
              </p>
              <p className="text-base font-medium leading-relaxed text-[#0f0f0f]">
                My path spans Computer Science education (B.Tech, 2019–2023), a focused period of UPSC preparation that strengthened discipline, consistency and analytical thinking, backend engineering experience, and my current work on enterprise HRMS software at Temflo Systems Private Limited.
              </p>
            </div>

            {/* Verified factual index */}
            <dl className="mt-12 grid max-w-4xl grid-cols-2 gap-6 border-t border-[#d8d6ce] pt-8 sm:grid-cols-4">
              {[
                ["Current Employer", "Temflo Systems Pvt. Ltd."],
                ["Joined", "07 December 2026"],
                ["Education", "B.Tech CSE · CGPA 8.10"],
                ["Primary Focus", "Backend & Full-Stack"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="mono text-[9px] uppercase tracking-[0.18em] text-[#6e6d68]">
                    {k}
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-[#151515]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
