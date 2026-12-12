"use client";

import { motion } from "motion/react";

type Props = {
  children: React.ReactNode;
  from?: "up" | "down" | "left" | "right";
  delay?: number;
  className?: string;
};

const offsets = {
  up: { y: 40, x: 0 },
  down: { y: -40, x: 0 },
  left: { x: -60, y: 0 },
  right: { x: 60, y: 0 },
};

export default function Reveal({ children, from = "up", delay = 0, className }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, ...offsets[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
