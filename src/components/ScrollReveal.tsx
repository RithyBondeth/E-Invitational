"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

const offsets = {
  rise: { x: 0, y: 26 },
  left: { x: -24, y: 0 },
  right: { x: 24, y: 0 },
  paper: { x: 0, y: 20 },
} as const;

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  from?: keyof typeof offsets;
}

/**
 * Hardware-composited one-shot reveal (`translate3d` + `opacity`) so revealed
 * sections stay completely inert with zero scroll listeners attached.
 */
export function ScrollReveal({ children, className, from = "rise" }: ScrollRevealProps) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  const { x, y } = offsets[from];
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
