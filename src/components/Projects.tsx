"use client";

import { useEffect, useRef, useState } from "react";
import { LayoutGroup } from "motion/react";
import { projects } from "@/data/projects";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useLang } from "@/lib/i18n";
import ProjectCard from "./projects/ProjectCard";
import Reveal from "./Reveal";

const ROW_SIZE = 5;

export default function Projects() {
  const { t } = useLang();
  const [selected, setSelected] = useState<string | null>(null);
  const mobile = useMediaQuery("(max-width: 767px)");
  const areaRef = useRef<HTMLDivElement>(null);

  const select = (id: string) => setSelected(id);
  const close = () => setSelected(null);

  // Ao abrir/trocar de carta, traz a área das cartas pra tela.
  useEffect(() => {
    if (selected) areaRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [selected]);

  const indexed = projects.map((project, index) => ({ project, index }));
  const current = indexed.find((p) => p.project.id === selected);
  const others = indexed.filter((p) => p.project.id !== selected);

  const rows: (typeof indexed)[] = [];
  for (let i = 0; i < indexed.length; i += ROW_SIZE) rows.push(indexed.slice(i, i + ROW_SIZE));

  return (
    <section id="projetos" className="bg-[#07070b] px-6 py-28 md:px-14">
      <div className="mx-auto max-w-6xl">
        <Reveal from="left">
          <p className="font-mono text-sm uppercase tracking-widest text-neutral-500">{t.projects.eyebrow}</p>
          <h2 className="mt-3 text-5xl font-black tracking-tight text-white md:text-7xl">
            {t.projects.title}{" "}
            <span className="font-script font-normal italic text-violet">{t.projects.titleAccent}</span>
          </h2>
          <p className="mt-4 text-neutral-400">{t.projects.hint}</p>
        </Reveal>

        <div ref={areaRef} className="mt-14 scroll-mt-24">
          <LayoutGroup>
            {current ? (
              <div className="flex flex-col gap-8">
                <ProjectCard
                  project={current.project}
                  index={current.index}
                  mode="expanded"
                  mobile={mobile}
                  onSelect={() => {}}
                  onClose={close}
                />

                {/* demais cartas empilhadas, com parte visível */}
                <div className={mobile ? "flex flex-col" : "flex justify-center pt-4"}>
                  {others.map(({ project, index }, i) => (
                    <div key={project.id} className={i === 0 ? "" : mobile ? "-mt-5" : "-ml-14"}>
                      <ProjectCard
                        project={project}
                        index={index}
                        mode="collapsed"
                        mobile={mobile}
                        onSelect={() => select(project.id)}
                        onClose={close}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : mobile ? (
              <div className="flex flex-col">
                {indexed.map(({ project, index }, i) => (
                  <div key={project.id} className={i === 0 ? "" : "-mt-3"}>
                    <ProjectCard
                      project={project}
                      index={index}
                      mode="normal"
                      mobile
                      onSelect={() => select(project.id)}
                      onClose={close}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-6">
                {rows.map((row, r) => (
                  <div key={r} className={`flex ${r % 2 ? "pl-10" : "pr-10"}`}>
                    {row.map(({ project, index }, i) => (
                      <div key={project.id} className={`min-w-0 flex-1 ${i === 0 ? "" : "-ml-5"}`}>
                        <ProjectCard
                          project={project}
                          index={index}
                          mode="normal"
                          mobile={false}
                          onSelect={() => select(project.id)}
                          onClose={close}
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </LayoutGroup>
        </div>
      </div>
    </section>
  );
}
