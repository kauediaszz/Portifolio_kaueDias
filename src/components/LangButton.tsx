"use client";

import { useId } from "react";
import { motion } from "motion/react";
import { useLang } from "@/lib/i18n";

function UkFlag() {
  const id = useId();
  return (
    <svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <clipPath id={`${id}t`}>
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" clipPath={`url(#${id}t)`} stroke="#C8102E" strokeWidth="4" />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

function BrFlag() {
  return (
    <svg viewBox="0 0 20 14" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <rect width="20" height="14" fill="#009C3B" />
      <path d="M10 1.6 18.4 7 10 12.4 1.6 7z" fill="#FFDF00" />
      <circle cx="10" cy="7" r="3.1" fill="#002776" />
    </svg>
  );
}

/**
 * Botão redondo de idioma. Mostra a bandeira do idioma para o qual vai trocar:
 * em PT mostra a inglesa; em EN mostra a do Brasil.
 */
export default function LangButton({ size = "sm" }: { size?: "sm" | "md" }) {
  const { lang, toggle, t } = useLang();
  const box = size === "sm" ? "h-7 w-7" : "h-10 w-10";

  return (
    <motion.button
      type="button"
      onClick={toggle}
      aria-label={t.nav.switchLang}
      title={t.nav.langName}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 1.25 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className={`block ${box} overflow-hidden rounded-full border border-neutral-900 bg-neutral-100 outline-none focus-visible:ring-2 focus-visible:ring-violet`}
      style={{ boxShadow: "3px 3px 0 #6d28d9" }}
    >
      {lang === "pt" ? <UkFlag /> : <BrFlag />}
    </motion.button>
  );
}
