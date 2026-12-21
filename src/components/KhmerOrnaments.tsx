"use client";

import { motion } from "motion/react";

const EASE_EDITORIAL = [0.19, 1, 0.22, 1] as const;

export function KhmerCrestDivider({
  tone = "light",
  className = "",
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const lineGrad =
    tone === "dark"
      ? "from-transparent via-[#E2C278]/70 to-[#FDFED2]/85"
      : "from-transparent via-[#B88E37]/55 to-[#9E7727]/80";
  const lineGradRight =
    tone === "dark"
      ? "from-[#FDFED2]/85 via-[#E2C278]/70 to-transparent"
      : "from-[#9E7727]/80 via-[#B88E37]/55 to-transparent";

  return (
    <div
      className={`flex items-center justify-center gap-3 sm:gap-4 w-full max-w-[340px] mx-auto select-none ${className}`}
      aria-hidden="true"
    >
      <motion.span
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.95, delay: 0.1, ease: EASE_EDITORIAL }}
        className={`h-px flex-1 origin-right bg-gradient-to-r ${lineGrad}`}
      />
      <motion.img
        src="/images/khmer-crest-gold.png"
        alt=""
        width={129}
        height={155}
        loading="eager"
        decoding="async"
        initial={{ opacity: 0, scale: 0.72, y: 6 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
        className="w-8 sm:w-9 h-auto object-contain shrink-0 drop-shadow-[0_1px_4px_rgba(138,100,26,0.22)]"
      />
      <motion.span
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.95, delay: 0.1, ease: EASE_EDITORIAL }}
        className={`h-px flex-1 origin-left bg-gradient-to-r ${lineGradRight}`}
      />
    </div>
  );
}
