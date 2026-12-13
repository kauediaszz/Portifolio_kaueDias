"use client";

import { techIcons, type TechKey } from "@/data/techIcons";
import { useLang } from "@/lib/i18n";

/**
 * Ícones das tecnologias com tooltip.
 * Desktop: tooltip no hover. Mobile/teclado: tooltip ao tocar/focar o ícone.
 */
export default function TechIcons({ tech, size = "md" }: { tech: TechKey[]; size?: "sm" | "md" }) {
  const { t: tr } = useLang();
  const box = size === "sm" ? "h-8 w-8" : "h-10 w-10";
  const icon = size === "sm" ? "h-4 w-4" : "h-5 w-5";

  return (
    <ul className="flex flex-wrap gap-2" aria-label={tr.projects.techUsed}>
      {tech.map((key) => {
        const t = techIcons[key];
        return (
          <li key={key}>
            <button
              type="button"
              onClick={(e) => e.stopPropagation()}
              aria-label={t.name}
              className={`group/tech relative flex ${box} items-center justify-center rounded-lg border border-white/10 bg-white/5 outline-none transition-colors hover:border-white/30 focus-visible:border-violet`}
            >
              <svg viewBox={t.viewBox} className={icon} fill={t.color} aria-hidden>
                <path d={t.path} />
              </svg>
              <span
                role="tooltip"
                className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md bg-neutral-100 px-2 py-1 text-xs font-semibold text-neutral-900 opacity-0 shadow-[3px_3px_0_#6d28d9] transition duration-200 ease-out group-hover/tech:translate-y-0 group-hover/tech:opacity-100 group-focus/tech:translate-y-0 group-focus/tech:opacity-100"
              >
                {t.name}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
