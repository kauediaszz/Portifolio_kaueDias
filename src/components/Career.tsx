"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { experiences } from "@/data/content";
import { useLang } from "@/lib/i18n";
import Reveal from "./Reveal";

export default function Career() {
  const { lang, t } = useLang();
  const calloutRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: calloutP } = useScroll({
    target: calloutRef,
    offset: ["start end", "end start"],
  });
  const x = useTransform(calloutP, [0, 1], ["25%", "-35%"]);

  const { scrollYProgress: lineP } = useScroll({
    target: listRef,
    offset: ["start 70%", "end 60%"],
  });

  return (
    <section id="carreira" className="bg-[#0b0b12] py-28">
      {/* chamada com parallax horizontal ligado ao scroll */}
      <div ref={calloutRef} className="overflow-hidden py-10">
        <motion.p
          style={{ x }}
          className="whitespace-nowrap font-script text-[clamp(3.5rem,10vw,9rem)] italic leading-none text-violet"
        >
          {t.career.callout}
        </motion.p>
      </div>

      <div className="mx-auto mt-20 max-w-6xl px-6 md:px-14">
        <Reveal>
          <p className="font-mono text-sm uppercase tracking-widest text-neutral-500">{t.career.eyebrow}</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight text-white md:text-6xl">
            {t.career.title} <span className="text-violet">&amp;</span> {t.career.titleEnd}
          </h2>
        </Reveal>

        <div ref={listRef} className="relative mt-16">
          {/* linha que cresce com o scroll */}
          <div className="absolute left-[7px] top-0 h-full w-px bg-white/10 md:left-1/2" />
          <motion.div
            style={{ scaleY: lineP, transformOrigin: "top" }}
            className="absolute left-[7px] top-0 h-full w-px bg-violet md:left-1/2"
          />

          <ul className="space-y-16">
            {experiences.map((e, i) => (
              <li key={i} className="relative grid gap-4 pl-10 md:grid-cols-2 md:gap-20 md:pl-0">
                <span className="absolute left-0 top-2 h-4 w-4 rounded-full border-2 border-violet bg-[#0b0b12] md:left-1/2 md:-translate-x-1/2" />
                <Reveal from={i % 2 ? "right" : "left"} className={i % 2 ? "md:order-2" : ""}>
                  <p className="font-mono text-2xl text-white md:text-3xl">{e.period}</p>
                  <h3 className="mt-2 text-xl font-bold text-white">{lang === "en" ? e.roleEn : e.role}</h3>
                  <p className="font-script text-xl italic text-violet">{e.company}</p>
                </Reveal>
                <Reveal from={i % 2 ? "left" : "right"} delay={0.1} className="text-neutral-400">
                  {lang === "en" ? e.descriptionEn : e.description}
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
