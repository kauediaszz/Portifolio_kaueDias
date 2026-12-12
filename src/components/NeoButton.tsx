"use client";

import Link from "next/link";
import { motion } from "motion/react";

type Props = {
  children: React.ReactNode;
  href?: string;
  shadow?: string;
  active?: boolean;
  onClick?: () => void;
  className?: string;
  size?: "sm" | "md";
};

/**
 * Botão branco com sombra deslocada colorida.
 * Hover: cresce discretamente. Clique/ativo: cresce bem mais.
 */
export default function NeoButton({
  children,
  href,
  shadow = "#6fa3c7",
  active = false,
  onClick,
  className = "",
  size = "md",
}: Props) {
  const base =
    "block whitespace-nowrap rounded-md border border-neutral-900 bg-neutral-100 font-semibold text-neutral-900 outline-none focus-visible:ring-2 focus-visible:ring-violet " +
    (size === "sm" ? "px-3 py-1.5 text-xs " : "px-5 py-2 text-sm ");
  const style = { boxShadow: `4px 4px 0 ${shadow}` };

  return (
    <motion.div
      animate={{ scale: active ? 1.18 : 1 }}
      whileHover={{ scale: active ? 1.22 : 1.06 }}
      whileTap={{ scale: 1.3 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className="inline-block"
    >
      {href ? (
        <Link href={href} className={`${base}${className}`} style={style} aria-current={active ? "true" : undefined}>
          {children}
        </Link>
      ) : (
        <button type="button" onClick={onClick} className={`${base}${className}`} style={style}>
          {children}
        </button>
      )}
    </motion.div>
  );
}
