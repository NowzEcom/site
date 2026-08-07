"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  /** de onde o elemento entra. "up" é o padrão. */
  from?: "up" | "left" | "right";
};

const offset = {
  up: { x: 0, y: 40 },
  left: { x: -64, y: 0 },
  right: { x: 64, y: 0 },
};

export default function Reveal({
  children,
  delay = 0,
  className,
  from = "up",
}: RevealProps) {
  const { x, y } = offset[from];

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
