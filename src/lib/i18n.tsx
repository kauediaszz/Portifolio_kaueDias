"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { ui } from "@/data/i18n";

export type Lang = "pt" | "en";

type Ctx = {
  lang: Lang;
  toggle: () => void;
  /** textos fixos da interface no idioma atual (src/data/i18n.ts) */
  t: (typeof ui)[Lang];
};

const LangContext = createContext<Ctx | null>(null);
const STORAGE_KEY = "lang";

/** Idioma do site inteiro (todas as páginas). Fica salvo no navegador. */
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("pt");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "pt" || saved === "en") setLang(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }, [lang]);

  const toggle = useCallback(() => {
    setLang((cur) => {
      const next = cur === "pt" ? "en" : "pt";
      localStorage.setItem(STORAGE_KEY, next);
      return next;
    });
  }, []);

  return <LangContext.Provider value={{ lang, toggle, t: ui[lang] }}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang precisa estar dentro de <LanguageProvider>");
  return ctx;
}

/** Escolhe o texto do idioma atual: pick({ pt: "...", en: "..." }) */
export function pick<T>(lang: Lang, value: { pt: T; en: T }) {
  return value[lang];
}
