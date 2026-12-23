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

const CHAN_TINTS = {
  gold: "#8a5f1d", lavender: "#6d50ab", cream: "#b9852e", sky: "#3c7cab", sage: "#5f7a38",
} as const;
export type ChanTint = keyof typeof CHAN_TINTS;

/** Phka chan as an SVG group about 100 units across. Colours live in ArtTextures. */
export function Chan({ tint = "gold" }: { tint?: ChanTint }) {
  const edge = CHAN_TINTS[tint];
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {[0, 90, 180, 270].map((a) => (
        <g key={a} className="chan-small" transform={`rotate(${a})`}>
          <path d="M0 -8C-11 -16 -12 -27 -6 -33Q-3 -32 0 -37Q3 -32 6 -33C12 -27 11 -16 0 -8Z" fill={`url(#chan-${tint})`} stroke={edge} strokeWidth="1" />
          <path d="M0 -14V-30" stroke={edge} strokeWidth=".7" opacity=".6" />
        </g>
      ))}
      {[45, 135, 225, 315].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M0 -6C-22 -15 -23 -33 0 -50C23 -33 22 -15 0 -6Z" fill={`url(#chan-${tint})`} stroke={edge} strokeWidth="1.2" />
          <path d="M0 -12C-13 -19 -14 -31 0 -42C14 -31 13 -19 0 -12ZM0 -12V-38M-3 -14Q-9 -25 -2.4 -36M3 -14Q9 -25 2.4 -36" fill="none" stroke={edge} strokeWidth=".7" opacity=".55" />
        </g>
      ))}
      <circle r="12" fill="#8a5f1d" />
      <circle r="10.4" fill="none" stroke="#ffe9ae" strokeWidth="3" strokeDasharray="0 4.667" />
      <circle r="7.4" fill="url(#chan-heart)" stroke="#8a5f1d" strokeWidth=".8" />
    </g>
  );
}

export function ChanFlower({ tint, className = "" }: { tint?: ChanTint; className?: string }) {
  return <svg className={`chan ${className}`} viewBox="-52 -52 104 104" aria-hidden="true"><Chan tint={tint} /></svg>;
}

/** Rings of phka chan petals in fine gold line, for behind the welcome. */
export function ChanMandala() {
  const ring = (count: number, inner: number, outer: number, width: number, offset = 0) =>
    Array.from({ length: count }, (_, i) => {
      const mid = inner + (outer - inner) * 0.5;
      return (
        <g key={i} transform={`rotate(${(360 / count) * (i + offset)})`}>
          <path d={`M0 ${-inner}C${-width} ${-mid + 4} ${-width} ${-mid - (outer - inner) * 0.2} 0 ${-outer}C${width} ${-mid - (outer - inner) * 0.2} ${width} ${-mid + 4} 0 ${-inner}Z`} />
          <path d={`M0 ${-inner - 8}C${-width * 0.55} ${-mid} ${-width * 0.5} ${-mid - (outer - inner) * 0.14} 0 ${-outer + 12}C${width * 0.5} ${-mid - (outer - inner) * 0.14} ${width * 0.55} ${-mid} 0 ${-inner - 8}Z`} opacity=".6" />
        </g>
      );
    });
  return (
    <svg className="mandala" viewBox="-400 -400 800 800" aria-hidden="true">
      <g className="mandala-turn">{ring(16, 262, 392, 52)}{ring(16, 262, 340, 26, 0.5)}<circle r="256" /><circle r="248" strokeDasharray="0 11.6" strokeWidth="4" /></g>
      <g className="mandala-turn">{ring(8, 120, 240, 60)}{ring(8, 120, 206, 32, 0.5)}<circle r="114" /></g>
    </svg>
  );
}
