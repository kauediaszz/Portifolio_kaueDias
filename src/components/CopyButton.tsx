"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import NeoButton from "./NeoButton";
import { useLang } from "@/lib/i18n";

/** Botão que copia um texto e mostra "Copiado!" por 2s. */
export default function CopyButton({ label, text, shadow }: { label: string; text: string; shadow?: string }) {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // navegador bloqueou a cópia: mantém o texto visível pra copiar à mão
    }
  };

  return (
    <>
      <NeoButton shadow={shadow} onClick={copy}>
        {/* grid empilha os dois textos: o botão mantém a largura do maior */}
        <span className="grid overflow-hidden">
          <AnimatePresence initial={false}>
            <motion.span
              key={copied ? "copied" : "label"}
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="col-start-1 row-start-1 text-center"
            >
              {copied ? t.contact.copied : label}
            </motion.span>
          </AnimatePresence>
          {/* reserva o espaço do texto maior pra não mudar o tamanho do botão */}
          <span aria-hidden className="invisible col-start-1 row-start-1">
            {label.length >= t.contact.copied.length ? label : t.contact.copied}
          </span>
        </span>
      </NeoButton>
      <span className="sr-only" aria-live="polite">
        {copied ? t.contact.copiedSr : ""}
      </span>
    </>
  );
}
