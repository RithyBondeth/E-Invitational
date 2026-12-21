"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

const entrances = {
  rise: ["translateY(42px)", "translateY(0px)"],
  left: ["translate(-48px, 18px)", "translate(0px, 0px)"],
  right: ["translate(48px, 18px)", "translate(0px, 0px)"],
  paper: [
    "perspective(1200px) translateY(48px) rotateX(-12deg) scale(.94)",
    "perspective(1200px) translateY(0px) rotateX(0deg) scale(1)",
  ],
};

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  from?: keyof typeof entrances;
}

// Finish the entrance in the bottom quarter of the viewport, leaving the
// reading area still. Track the layout position, independent of the transform.
export function ScrollReveal({ children, className, from = "rise" }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.74"],
  });
  const transform = useTransform(scrollYProgress, [0, 1], entrances[from], {
    ease: (t) => 1 - (1 - t) ** 2,
  });
  const opacity = useTransform(scrollYProgress, [0, 0.8], [0.1, 1]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={reduced ? undefined : { transform, opacity }}
    >
      {children}
    </motion.div>
  );
}
