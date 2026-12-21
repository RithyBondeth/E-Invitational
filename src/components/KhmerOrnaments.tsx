"use client";

import { motion } from "motion/react";

const EASE_EDITORIAL = [0.19, 1, 0.22, 1] as const;

/**
 * Museum-grade hand-painted antique gold Khmer Kbach Phnhi Tes top arch
 * with velvety silk-curtain reveal synced to the opening state.
 */
export function KhmerPaintedArch({
  className = "",
  priority = false,
  animateReveal = true,
  revealed = true,
}: {
  className?: string;
  priority?: boolean;
  animateReveal?: boolean;
  revealed?: boolean;
}) {
  return (
    <motion.div
      initial={
        animateReveal
          ? { opacity: 0, y: -16, clipPath: "inset(0% 0% 100% 0%)" }
          : false
      }
      animate={
        animateReveal && revealed
          ? { opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }
          : undefined
      }
      transition={{ duration: 1.35, delay: 0.08, ease: EASE_EDITORIAL }}
      className={`relative w-full pointer-events-none select-none ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/khmer-arch-gold.png"
        alt=""
        width={756}
        height={483}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className="w-full h-auto object-contain drop-shadow-[0_2px_6px_rgba(138,100,26,0.16)]"
      />
    </motion.div>
  );
}

/**
 * Museum-grade hand-painted antique gold symmetrical Khmer lotus bottom corners.
 */
export function KhmerPaintedBottomCorners({
  className = "",
  revealed = true,
}: {
  className?: string;
  revealed?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={{ duration: 1.25, delay: 0.45, ease: EASE_EDITORIAL }}
      className={`relative w-full pointer-events-none select-none ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/khmer-lotus-bottom-gold.png"
        alt=""
        width={756}
        height={457}
        loading="eager"
        decoding="async"
        className="w-full h-auto object-contain drop-shadow-[0_2px_6px_rgba(138,100,26,0.14)]"
      />
    </motion.div>
  );
}

/**
 * Editorial Khmer Gold Finial Divider: flanking silk hairlines draw outward smoothly
 * from the center hand-painted Cambodian crown crest as it enters view.
 */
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

/**
 * Refined haute-couture typographic monogram crest with animated crown drop
 * and subtle oval border draw.
 */
export function EditorialMonogram({
  tone = "light",
  size = "lg",
  revealed = true,
}: {
  tone?: "light" | "dark";
  size?: "sm" | "lg";
  revealed?: boolean;
}) {
  const isDark = tone === "dark";
  const outerStroke = isDark ? "rgba(253, 254, 210, 0.44)" : "rgba(184, 142, 55, 0.62)";
  const innerStroke = isDark ? "rgba(226, 194, 120, 0.24)" : "rgba(33, 39, 57, 0.15)";
  const letterColor = isDark ? "text-foil-on-navy" : "text-[#212739]";
  const ampColor = isDark ? "text-[#C2B6D6]" : "text-[#B88E37]";
  const dateColor = isDark ? "text-[#FDFED2]/78" : "text-[#212739]/65";

  return (
    <div className="relative inline-flex flex-col items-center">
      {/* Hand-painted gold Khmer finial descending softly onto the oval */}
      <motion.img
        src="/images/khmer-crest-gold.png"
        alt=""
        width={129}
        height={155}
        loading="eager"
        decoding="async"
        initial={{ opacity: 0, y: -12, scale: 0.85 }}
        animate={
          revealed
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0, y: -12, scale: 0.85 }
        }
        transition={{ duration: 0.95, delay: 0.34, ease: EASE_EDITORIAL }}
        className={`${
          size === "sm" ? "w-7 -mb-2" : "w-9 sm:w-10 -mb-2.5"
        } h-auto relative z-10 select-none pointer-events-none drop-shadow-[0_2px_4px_rgba(138,100,26,0.2)]`}
      />

      <div
        className={`relative flex flex-col items-center justify-center rounded-full ${
          size === "sm" ? "w-24 h-28" : "w-32 h-40 sm:w-36 sm:h-44"
        }`}
        style={{
          background: isDark
            ? "radial-gradient(circle, rgba(253,254,210,0.08) 0%, rgba(33,39,57,0.5) 70%)"
            : "radial-gradient(circle, rgba(253,254,210,0.68) 0%, rgba(250,246,233,0.42) 72%)",
        }}
      >
        {/* Ultra-fine self-drawing double hairline oval */}
        <svg
          viewBox="0 0 140 172"
          fill="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          <motion.rect
            x="1.5"
            y="1.5"
            width="137"
            height="169"
            rx="68.5"
            stroke={outerStroke}
            strokeWidth="1.2"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={
              revealed
                ? { pathLength: 1, opacity: 1 }
                : { pathLength: 0, opacity: 0 }
            }
            transition={{ duration: 1.35, delay: 0.22, ease: EASE_EDITORIAL }}
          />
          <motion.rect
            x="7"
            y="7"
            width="126"
            height="158"
            rx="63"
            stroke={innerStroke}
            strokeWidth="0.9"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={
              revealed
                ? { pathLength: 1, opacity: 1 }
                : { pathLength: 0, opacity: 0 }
            }
            transition={{ duration: 1.45, delay: 0.32, ease: EASE_EDITORIAL }}
          />
        </svg>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={
            revealed
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 0.92 }
          }
          transition={{ duration: 0.95, delay: 0.42, ease: EASE_EDITORIAL }}
          className="flex flex-col items-center"
        >
          <div className="flex items-baseline gap-1.5">
            <span
              className={`font-[family-name:var(--font-cormorant)] font-medium leading-none ${letterColor} ${
                size === "sm" ? "text-3xl" : "text-4xl sm:text-5xl"
              }`}
            >
              S
            </span>
            <span
              className={`font-[family-name:var(--font-cormorant)] italic leading-none ${ampColor} ${
                size === "sm" ? "text-xl" : "text-2xl sm:text-3xl"
              }`}
            >
              &amp;
            </span>
            <span
              className={`font-[family-name:var(--font-cormorant)] font-medium leading-none ${letterColor} ${
                size === "sm" ? "text-3xl" : "text-4xl sm:text-5xl"
              }`}
            >
              M
            </span>
          </div>
          <span
            className={`mt-2 font-[family-name:var(--font-cinzel)] tracking-[0.22em] ${dateColor} ${
              size === "sm" ? "text-[8px]" : "text-[9px] sm:text-[10px]"
            }`}
          >
            10 · 01 · 27
          </span>
        </motion.div>
      </div>
    </div>
  );
}
