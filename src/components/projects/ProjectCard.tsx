"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import type { Project } from "@/data/projects";
import { useLang } from "@/lib/i18n";
import TechIcons from "./TechIcons";
import ProjectGallery, { ImagePlaceholder } from "./ProjectGallery";

export type CardMode = "normal" | "expanded" | "collapsed";

const spring = { type: "spring", stiffness: 160, damping: 24 } as const;

function StatusBadge() {
  const { t } = useLang();
  return (
    <span className="shrink-0 rounded-full bg-violet/20 px-2.5 py-0.5 text-xs font-semibold text-violet">
      {t.projects.inProgress}
    </span>
  );
}

function GithubLink({ href }: { href: string }) {
  const { t } = useLang();
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      className="inline-flex w-fit shrink-0 items-center gap-1 rounded-md border border-white/20 px-3 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
    >
      {t.projects.github} ↗
    </a>
  );
}

/** Área da descrição. O texto vem de `description` em src/data/projects.ts. */
function Description({ text, clamp }: { text: string; clamp?: boolean }) {
  return (
    <div data-slot="descricao" className={`text-sm leading-relaxed text-neutral-400 ${clamp ? "line-clamp-3" : ""}`}>
      {text}
    </div>
  );
}

function Cover({ project }: { project: Project }) {
  const { t } = useLang();
  const cover = project.images[0];
  return (
    <div className="relative h-full w-full overflow-hidden">
      {cover ? (
        <Image
          src={cover}
          alt={`${t.projects.cover} ${project.name}`}
          fill
          quality={85}
          sizes="(min-width: 768px) 25vw, 100vw"
          className="object-cover object-top"
        />
      ) : (
        <ImagePlaceholder label={t.projects.imageSoon} />
      )}
    </div>
  );
}

/** Barra de janela no topo do card (inspirada no print): ✕ + − e linha roxa. */
function WindowBar({ compact, onClose, moving }: { compact?: boolean; onClose?: () => void; moving?: boolean }) {
  const dot = compact ? "h-2.5 w-2.5 text-[6px]" : "h-4 w-4 text-[9px]";
  // só a primeira bolinha tem ícone; as outras ficam vazias
  const icons = ["✕", "", ""];
  const { t } = useLang();

  return (
    <div className="shrink-0">
      <div className={`flex items-center bg-black ${compact ? "h-5 gap-1 px-2" : "h-9 gap-2 px-3"}`}>
        {icons.map((icon, i) =>
          i === 0 && onClose ? (
            <button
              key={icon}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              aria-label={t.projects.close}
              className={`flex ${dot} items-center justify-center rounded-full border border-white/40 leading-none text-white/70 transition-colors hover:border-violet hover:bg-violet hover:text-white`}
            >
              {icon}
            </button>
          ) : (
            <span
              key={i}
              aria-hidden
              className={`flex ${dot} items-center justify-center rounded-full border border-white/25 leading-none text-white/40`}
            >
              {icon}
            </span>
          )
        )}
      </div>
      {/* com o card aberto, a linha fica invisível aqui porque o TracingBorder assume o lugar dela */}
      <div
        className={`bg-[#6d28d9] ${compact ? "h-[2px]" : "h-[3px]"} ${moving ? "invisible motion-reduce:visible" : ""}`}
      />
    </div>
  );
}

// posição da linha roxa: barra h-9 (36px) + metade da linha de 3px
const LINE_Y = 37.5;

/**
 * Card aberto: a própria linha roxa da barra sai do lugar e contorna o card.
 * O traço tem o tamanho da largura do card, então começa exatamente onde a linha fixa estava.
 */
function TracingBorder() {
  const ref = useRef<SVGSVGElement>(null);
  const [segment, setSegment] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth - 3;
      const h = el.clientHeight - LINE_Y - 1.5;
      if (w > 0 && h > 0) setSegment((w / (2 * (w + h))) * 100);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <svg ref={ref} aria-hidden className="pointer-events-none absolute inset-0 z-20 h-full w-full motion-reduce:hidden">
      {segment > 0 && (
        <rect
          x="1.5"
          y={LINE_Y}
          pathLength={100}
          className="card-trace fill-none stroke-[#6d28d9]"
          style={{ width: "calc(100% - 3px)", height: `calc(100% - ${LINE_Y + 1.5}px)` }}
          strokeWidth={3}
          strokeDasharray={`${segment} ${100 - segment}`}
        />
      )}
    </svg>
  );
}

type Props = {
  project: Project;
  index: number;
  mode: CardMode;
  mobile: boolean;
  onSelect: () => void;
  onClose: () => void;
};

export default function ProjectCard({ project, index, mode, mobile, onSelect, onClose }: Props) {
  const { lang, t } = useLang();
  const inProgress = !project.github;
  const description = lang === "en" ? project.descriptionEn : project.description;
  const tilt = [-2.5, -1, 1, 2.5, -1.5][index % 5];
  const interactive = mode !== "expanded";

  const sizeClass =
    mode === "expanded"
      ? "w-full md:h-[560px]"
      : mode === "collapsed"
        ? mobile
          ? "h-20 w-full"
          : "h-48 w-28"
        : mobile
          ? "h-[456px] w-full"
          : "h-[476px] w-full";

  const shadowOffset = mode === "collapsed" ? 3 : 4;

  return (
    <motion.article
      layout
      layoutId={project.id}
      transition={spring}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-expanded={mode === "expanded"}
      aria-label={interactive ? `${t.projects.open} ${project.name}` : undefined}
      onClick={interactive ? onSelect : undefined}
      onKeyDown={(e) => {
        if (interactive && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onSelect();
        }
        if (mode === "expanded" && e.key === "Escape") onClose();
      }}
      style={{
        rotate: mode === "normal" && !mobile ? tilt : 0,
        zIndex: mode === "expanded" ? 30 : undefined,
        boxShadow: `${shadowOffset}px ${shadowOffset}px 0 #6fa3c7`,
      }}
      whileHover={interactive ? { y: mode === "collapsed" ? -16 : -12, rotate: 0, zIndex: 20 } : undefined}
      className={`relative flex shrink-0 flex-col overflow-hidden rounded-lg border border-white/20 bg-[#0b0b10] outline-none focus-visible:ring-2 focus-visible:ring-violet ${
        interactive ? "cursor-pointer" : ""
      } ${sizeClass}`}
    >
      <WindowBar
        compact={mode === "collapsed"}
        onClose={mode === "expanded" ? onClose : undefined}
        moving={mode === "expanded"}
      />
      {mode === "expanded" && <TracingBorder />}
      <div className="relative min-h-0 flex-1">
      {mode === "collapsed" && (
        <motion.div layout="position" className={`flex h-full items-center gap-3 ${mobile ? "px-4" : "flex-col p-2"}`}>
          <div className={`relative shrink-0 overflow-hidden rounded-md ${mobile ? "h-10 w-10" : "h-20 w-full"}`}>
            <Cover project={project} />
          </div>
          <p className={`font-semibold text-white/80 ${mobile ? "text-sm" : "line-clamp-3 text-center text-xs"}`}>
            {project.name}
          </p>
        </motion.div>
      )}

      {mode === "normal" && (
        <motion.div layout="position" className="flex h-full flex-col">
          <div className="relative h-44 shrink-0">
            <Cover project={project} />
          </div>
          <div className="flex flex-1 flex-col gap-3 p-4">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-bold leading-tight text-white">{project.name}</h3>
              {inProgress && <StatusBadge />}
            </div>
            <Description text={description} clamp />
            <div className="mt-auto">
              <TechIcons tech={project.tech} size="sm" />
            </div>
          </div>
        </motion.div>
      )}

      {mode === "expanded" && (
        <motion.div
          layout="position"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="flex h-full flex-col md:flex-row"
        >
          <div className="relative aspect-[4/3] w-full shrink-0 md:aspect-auto md:h-full md:w-[60%]">
            <ProjectGallery images={project.images} name={project.name} />
          </div>

          <div className="flex min-h-0 flex-1 flex-col gap-4 p-6">
            {/* fechar fica no ✕ da barra de janela */}
            <div className="shrink-0">
              <h3 className="text-2xl font-black leading-tight text-white md:text-3xl">{project.name}</h3>
            </div>
            {inProgress && <StatusBadge />}
            {/* descrição rola sozinha se for longa; ícones ficam sempre visíveis */}
            <div
              tabIndex={0}
              aria-label={t.projects.description}
              className="min-h-0 flex-1 overflow-y-auto pr-2 outline-none [scrollbar-color:#a78bfa33_transparent] [scrollbar-width:thin] focus-visible:ring-1 focus-visible:ring-violet"
            >
              <Description text={description} />
            </div>
            <div className="flex shrink-0 flex-col gap-4 border-t border-white/10 pt-4">
              <TechIcons tech={project.tech} />
              {project.github && <GithubLink href={project.github} />}
            </div>
          </div>
        </motion.div>
      )}
      </div>
    </motion.article>
  );
}
