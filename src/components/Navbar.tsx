"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import NeoButton from "./NeoButton";
import LangButton from "./LangButton";
import { useLang } from "@/lib/i18n";

// label vem de src/data/i18n.ts (nav.<id>)
const items = [
  { id: "inicio", href: "/#inicio", shadow: "#6fa3c7" },
  { id: "tecnologias", href: "/#tecnologias", shadow: "#6d28d9" },
  { id: "projetos", href: "/#projetos", shadow: "#6fa3c7" },
  { id: "carreira", href: "/#carreira", shadow: "#6d28d9" },
  { id: "contato", href: "/#contato", shadow: "#6fa3c7" },
  { id: "sobre", href: "/sobre", shadow: "#0e6ba8" },
] as const;

const fallSpring = { type: "spring", stiffness: 140, damping: 16 } as const;

/** true depois de `ms` sem interação; volta a false a cada movimento. */
function useIdle(ms: number) {
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const wake = () => {
      setIdle(false);
      clearTimeout(timer);
      timer = setTimeout(() => setIdle(true), ms);
    };
    const events = ["mousemove", "mousedown", "wheel", "scroll", "keydown", "touchstart"] as const;
    events.forEach((ev) => window.addEventListener(ev, wake, { passive: true }));
    wake();
    return () => {
      clearTimeout(timer);
      events.forEach((ev) => window.removeEventListener(ev, wake));
    };
  }, [ms]);

  return idle;
}

export default function Navbar() {
  const pathname = usePathname();
  const { t } = useLang();
  const [section, setSection] = useState("inicio");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (pathname !== "/") return;
    const targets = items
      .filter((i) => i.id !== "sobre")
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => !!el);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setSection(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [pathname]);

  // Botões somem após 5s sem interação e voltam quando o usuário interage.
  const idle = useIdle(5000);
  // Botão de idioma: regra própria de 3s.
  const langIdle = useIdle(3000);
  const [entered, setEntered] = useState(false);

  // Menu mobile: fecha ao trocar de página, com Esc, e trava o scroll enquanto aberto.
  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const current = pathname === "/sobre" ? "sobre" : section;
  // Desktop: o botão de idioma só aparece na seção Início da página principal.
  const showLang = pathname === "/" && section === "inicio" && !langIdle;

  return (
    <>
      {/* Desktop: botões em linha */}
      <nav
        aria-label="Principal"
        className="fixed inset-x-0 top-0 z-50 hidden justify-end gap-3 overflow-x-auto px-8 py-4 [scrollbar-width:none] md:flex"
      >
        {items.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ y: -90, opacity: 0 }}
            animate={idle ? { y: -90, opacity: 0 } : { y: 0, opacity: 1 }}
            transition={{ ...fallSpring, delay: (entered ? 0 : 0.5) + i * 0.07 }}
            onAnimationComplete={() => i === items.length - 1 && setEntered(true)}
            className="shrink-0 px-1 py-1"
          >
            <NeoButton href={item.href} shadow={item.shadow} active={current === item.id} size="sm">
              {t.nav[item.id]}
            </NeoButton>
          </motion.div>
        ))}
        <motion.div
          initial={{ y: -90, opacity: 0 }}
          animate={showLang ? { y: 0, opacity: 1 } : { y: -90, opacity: 0 }}
          transition={{ ...fallSpring, delay: entered ? 0 : 0.5 + items.length * 0.07 }}
          style={{ pointerEvents: showLang ? "auto" : "none" }}
          className="flex shrink-0 items-center px-1 py-1"
        >
          <LangButton />
        </motion.div>
      </nav>

      {/* Mobile: botão hambúrguer com o mesmo sumiço de 5s */}
      <motion.button
        type="button"
        onClick={() => setMenuOpen(true)}
        aria-label={t.nav.openMenu}
        aria-expanded={menuOpen}
        aria-controls="menu-mobile"
        initial={{ y: -90, opacity: 0 }}
        animate={idle && !menuOpen ? { y: -90, opacity: 0 } : { y: 0, opacity: 1 }}
        transition={{ ...fallSpring, delay: entered ? 0 : 0.5 }}
        className="fixed right-5 top-5 z-50 flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-md border border-neutral-900 bg-neutral-100 md:hidden"
        style={{ boxShadow: "4px 4px 0 #6d28d9" }}
      >
        {[0, 1, 2].map((i) => (
          <span key={i} className="block h-0.5 w-5 rounded-full bg-neutral-900" />
        ))}
      </motion.button>

      {/* Mobile: aba lateral */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-[60] md:hidden">
            <motion.div
              className="absolute inset-0 bg-black/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.nav
              id="menu-mobile"
              aria-label="Principal"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              className="absolute inset-y-0 right-0 flex w-72 max-w-[85vw] flex-col border-l border-white/15 bg-[#0b0b10]"
            >
              <div className="flex h-9 shrink-0 items-center justify-between bg-black px-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-white/60">{t.nav.menu}</span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label={t.nav.closeMenu}
                  className="flex h-6 w-6 items-center justify-center rounded-full border border-white/40 text-xs text-white/80"
                >
                  ✕
                </button>
              </div>
              <div className="h-[3px] shrink-0 bg-[#6d28d9]" />

              <ul className="flex flex-col gap-5 overflow-y-auto p-6">
                {items.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ x: 40, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                    onClick={() => setMenuOpen(false)}
                  >
                    <NeoButton href={item.href} shadow={item.shadow} active={current === item.id}>
                      {t.nav[item.id]}
                    </NeoButton>
                  </motion.li>
                ))}
                {/* idioma: no mobile fica sempre aqui dentro do menu */}
                <motion.li
                  initial={{ x: 40, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 + items.length * 0.05 }}
                  className="flex items-center gap-3 border-t border-white/10 pt-5"
                >
                  <LangButton size="md" />
                  <span className="text-sm font-semibold text-white/80">{t.nav.langName}</span>
                </motion.li>
              </ul>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
