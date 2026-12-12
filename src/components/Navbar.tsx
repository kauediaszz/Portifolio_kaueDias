"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import NeoButton from "./NeoButton";

const items = [
  { id: "inicio", label: "Início", href: "/#inicio", shadow: "#6fa3c7" },
  { id: "tecnologias", label: "Tecnologias", href: "/#tecnologias", shadow: "#6d28d9" },
  { id: "projetos", label: "Projetos", href: "/#projetos", shadow: "#6fa3c7" },
  { id: "carreira", label: "Carreira", href: "/#carreira", shadow: "#6d28d9" },
  { id: "contato", label: "Contato", href: "/#contato", shadow: "#6fa3c7" },
  { id: "sobre", label: "Mais sobre mim", href: "/sobre", shadow: "#0e6ba8" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [section, setSection] = useState("inicio");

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

  // Some após 5s sem interação e volta quando o usuário interage.
  const [idle, setIdle] = useState(false);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const wake = () => {
      setIdle(false);
      clearTimeout(timer);
      timer = setTimeout(() => setIdle(true), 5000);
    };
    const events = ["mousemove", "mousedown", "wheel", "scroll", "keydown", "touchstart"] as const;
    events.forEach((ev) => window.addEventListener(ev, wake, { passive: true }));
    wake();
    return () => {
      clearTimeout(timer);
      events.forEach((ev) => window.removeEventListener(ev, wake));
    };
  }, []);

  const current = pathname === "/sobre" ? "sobre" : section;

  return (
    <nav
      aria-label="Principal"
      className="fixed inset-x-0 top-0 z-50 flex justify-end gap-3 overflow-x-auto px-4 py-4 [scrollbar-width:none] md:px-8"
    >
      {items.map((item, i) => (
        <motion.div
          key={item.id}
          initial={{ y: -90, opacity: 0 }}
          animate={idle ? { y: -90, opacity: 0 } : { y: 0, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 140,
            damping: 16,
            delay: (entered ? 0 : 0.5) + i * 0.07,
          }}
          onAnimationComplete={() => i === items.length - 1 && setEntered(true)}
          className="shrink-0 px-1 py-1"
        >
          <NeoButton href={item.href} shadow={item.shadow} active={current === item.id} size="sm">
            {item.label}
          </NeoButton>
        </motion.div>
      ))}
    </nav>
  );
}
