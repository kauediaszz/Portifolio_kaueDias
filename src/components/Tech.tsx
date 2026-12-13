"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { techGroups } from "@/data/content";
import { techIcons } from "@/data/techIcons";
import { useLang } from "@/lib/i18n";
import NeoButton from "./NeoButton";
import Reveal from "./Reveal";

export default function Tech() {
  const { t } = useLang();
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const group = techGroups[index];

  const select = (i: number) => {
    setDir(i >= index ? 1 : -1);
    setIndex(i);
  };

  return (
    // -mt-[70vh] + z-10: começa a subir por cima do hero quando o azul está quase completo,
    // então o título já aparece embaixo da tela, sem tela vazia no meio.
    <section id="tecnologias" className="relative z-10 -mt-[70vh] bg-brand px-6 pb-28 pt-8 text-ink md:px-14 md:pt-10">
      <div className="mx-auto max-w-6xl">
        {/* margin 0px: anima assim que o título encosta na tela */}
        <Reveal from="left" margin="0px">
          <p className="font-mono text-sm uppercase tracking-widest">{t.tech.eyebrow}</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight md:text-7xl">
            {t.tech.title} <span className="font-script font-normal italic">{t.tech.titleAccent}</span>
          </h2>
        </Reveal>

        <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-4">
          {techGroups.map((g, i) => (
            <NeoButton key={g.id} shadow="#05080c" active={i === index} onClick={() => select(i)}>
              {g.title}
            </NeoButton>
          ))}
        </Reveal>

        <div className="mt-14 min-h-[260px]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={group.id}
              custom={dir}
              variants={{
                enter: (d: number) => ({ opacity: 0, x: 80 * d }),
                show: { opacity: 1, x: 0 },
                exit: (d: number) => ({ opacity: 0, x: -80 * d }),
              }}
              initial="enter"
              animate="show"
              exit="exit"
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="font-script text-4xl italic md:text-5xl">{group.title}</h3>
              <ul className="mt-8 flex flex-wrap gap-3">
                {group.items.map((key, i) => {
                  const t = techIcons[key];
                  return (
                    <motion.li
                      key={key}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + i * 0.04, duration: 0.5 }}
                      whileHover={{ y: -4, rotate: -1.5 }}
                      className="flex items-center gap-2.5 rounded-full border-2 border-ink bg-ink/5 py-1.5 pl-1.5 pr-4 text-base font-semibold md:pr-5 md:text-lg"
                    >
                      {/* fundo escuro pra cor do ícone não sumir no azul */}
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink" aria-hidden>
                        {t.path ? (
                          <svg viewBox={t.viewBox} className="h-5 w-5" fill={t.color}>
                            <path d={t.path} />
                          </svg>
                        ) : (
                          <span className="text-sm font-black" style={{ color: t.color }}>
                            {t.name[0]}
                          </span>
                        )}
                      </span>
                      {t.name}
                    </motion.li>
                  );
                })}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
