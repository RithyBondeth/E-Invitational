"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { INVITATION_DATA, type Language } from "@/lib/invitation-data";
import {
  EditorialMonogram,
  KhmerCrestDivider,
  KhmerPaintedArch,
  KhmerPaintedBottomCorners,
} from "./KhmerOrnaments";

interface HeroSectionProps {
  lang: Language;
  guestName?: string;
  isOpen: boolean;
}

const EASE_EDITORIAL = [0.19, 1, 0.22, 1] as const;

/**
 * Act II — Sumptuous Royal Midnight Blue (#212739) Raw Khmer Silk First Section.
 * Built with photorealistic woven raw silk bookcloth texture (`texture-navy-silk.png`),
 * hand-painted antique-gold Khmer Kbach top arch & lotus bottom corners, glowing
 * champagne-cream (#FDFED2) calligraphy, and subtle pastel silk moonlight depth.
 */
export function HeroSection({ lang, guestName, isOpen }: HeroSectionProps) {
  const isKm = lang === "km";
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const archY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const bottomY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-5%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.88], [1, 0.2]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100dvh] w-full navy-linen-surface text-[#FDFED2] flex flex-col items-center justify-center overflow-hidden px-4 py-10 sm:py-16 border-b border-[#E2C278]/40"
    >
      {/* Subtle atmospheric pastel moonlight glows over the Royal Blue raw silk */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-[400px] w-[400px] rounded-full blur-[120px] animate-watercolor-breathe"
        style={{ background: "rgba(194, 182, 214, 0.16)" }} // #C2B6D6 Lavender
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-24 h-[380px] w-[380px] rounded-full blur-[120px] animate-watercolor-breathe"
        style={{ background: "rgba(189, 224, 244, 0.15)", animationDelay: "5s" }} // #BDE0F4 Sky
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 h-[340px] w-[340px] rounded-full blur-[115px] animate-watercolor-breathe"
        style={{ background: "rgba(253, 254, 210, 0.1)", animationDelay: "9s" }} // #FDFED2 Cream
      />

      {/* Full-Height Royal Midnight Blue Woven Silk Invitation Sheet */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={isOpen ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
        className="relative w-full max-w-[680px] min-h-[88dvh] envelope-navy-cloth border border-[#E2C278]/48 shadow-[0_38px_100px_-24px_rgba(7,10,20,0.85),inset_0_1px_0_rgba(253,254,210,0.18)] flex flex-col items-center justify-between px-6 pt-28 pb-16 sm:px-14 sm:pt-36 sm:pb-24 text-center overflow-hidden"
      >
        {/* Self-drawing interior antique-gold hairline perimeter frame */}
        <svg
          aria-hidden="true"
          viewBox="0 0 680 960"
          preserveAspectRatio="none"
          fill="none"
          className="absolute inset-2.5 sm:inset-3.5 w-[calc(100%-20px)] sm:w-[calc(100%-28px)] h-[calc(100%-20px)] sm:h-[calc(100%-28px)] pointer-events-none"
        >
          <motion.rect
            x="1"
            y="1"
            width="678"
            height="958"
            stroke="rgba(253, 254, 210, 0.2)"
            strokeWidth="1.2"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={
              isOpen
                ? { pathLength: 1, opacity: 1 }
                : { pathLength: 0, opacity: 0 }
            }
            transition={{ duration: 1.45, delay: 0.1, ease: EASE_EDITORIAL }}
          />
        </svg>

        {/* Hand-Painted Antique-Gold Khmer Kbach Top Arch (silk-curtain unfurl + parallax) */}
        <motion.div
          style={{ y: archY }}
          className="absolute inset-x-0 top-0 pointer-events-none will-change-transform px-1 pt-1"
        >
          <KhmerPaintedArch priority revealed={isOpen} className="opacity-98" />
        </motion.div>

        {/* Hand-Painted Antique-Gold Khmer Lotus Bottom Corners */}
        <motion.div
          style={{ y: bottomY }}
          className="absolute inset-x-0 bottom-0 pointer-events-none will-change-transform px-1 pb-1"
        >
          <KhmerPaintedBottomCorners revealed={isOpen} className="opacity-90" />
        </motion.div>

        {/* Center Editorial Letterpress Typography */}
        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="relative z-10 flex flex-col items-center w-full my-auto"
        >
          {/* Ceremony Title */}
          <div className="space-y-1">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: "100%", opacity: 0 }}
                animate={isOpen ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }}
                transition={{ duration: 0.9, delay: 0.18, ease: EASE_EDITORIAL }}
                className="khmer-display text-lg sm:text-2xl text-foil-on-navy"
              >
                {INVITATION_DATA.ceremonyTitle.km}
              </motion.p>
            </div>
            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.24em" }}
              animate={
                isOpen
                  ? { opacity: 1, letterSpacing: "0.36em" }
                  : { opacity: 0, letterSpacing: "0.24em" }
              }
              transition={{ duration: 1.05, delay: 0.28, ease: EASE_EDITORIAL }}
              className="font-[family-name:var(--font-cinzel)] text-[10px] sm:text-[11px] uppercase text-[#BDE0F4]/90"
            >
              {INVITATION_DATA.ceremonyTitle.en}
            </motion.p>
          </div>

          {/* Hairline Couture Monogram Crest on Royal Navy */}
          <div className="my-5 sm:my-6">
            <EditorialMonogram tone="dark" size="lg" revealed={isOpen} />
          </div>

          {/* Couple Full Names — Warm Luminous Cream & Champagne Gold Foil */}
          <div className="space-y-2 w-full">
            <div>
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: "105%", opacity: 0 }}
                  animate={isOpen ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }}
                  transition={{ duration: 0.95, delay: 0.42, ease: EASE_EDITORIAL }}
                  className="khmer-display text-[1.95rem] sm:text-[2.6rem] text-foil-on-navy"
                >
                  {INVITATION_DATA.couple.groom.fullKm}
                </motion.h1>
              </div>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.85, delay: 0.52, ease: EASE_EDITORIAL }}
                className="font-[family-name:var(--font-cormorant)] text-xl sm:text-[1.7rem] tracking-[0.08em] text-[#FDFED2]/90 -mt-1.5 font-normal"
              >
                {INVITATION_DATA.couple.groom.fullEn}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={isOpen ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.85, delay: 0.58, ease: EASE_EDITORIAL }}
              className="flex items-center justify-center gap-4 py-1"
            >
              <motion.span
                initial={{ scaleX: 0 }}
                animate={isOpen ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 0.8, delay: 0.6, ease: EASE_EDITORIAL }}
                className="h-px w-12 origin-right bg-[#E2C278]/55"
              />
              <span className="font-[family-name:var(--font-cormorant)] italic text-3xl text-[#C2B6D6]">
                &amp;
              </span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={isOpen ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 0.8, delay: 0.6, ease: EASE_EDITORIAL }}
                className="h-px w-12 origin-left bg-[#E2C278]/55"
              />
            </motion.div>

            <div>
              <div className="overflow-hidden">
                <motion.h2
                  initial={{ y: "105%", opacity: 0 }}
                  animate={isOpen ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }}
                  transition={{ duration: 0.95, delay: 0.62, ease: EASE_EDITORIAL }}
                  className="khmer-display text-[1.95rem] sm:text-[2.6rem] text-foil-on-navy"
                >
                  {INVITATION_DATA.couple.bride.fullKm}
                </motion.h2>
              </div>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.85, delay: 0.72, ease: EASE_EDITORIAL }}
                className="font-[family-name:var(--font-cormorant)] text-xl sm:text-[1.7rem] tracking-[0.08em] text-[#FDFED2]/90 -mt-1.5 font-normal"
              >
                {INVITATION_DATA.couple.bride.fullEn}
              </motion.p>
            </div>
          </div>

          <KhmerCrestDivider tone="dark" className="my-7" />

          {/* Personalized Guest Dedication Ribbon */}
          {guestName && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.85, delay: 0.82, ease: EASE_EDITORIAL }}
              className="mb-6 px-6 py-2.5 border-y border-[#E2C278]/40 bg-[#171C2B]/60 foil-glance"
            >
              <p className="text-xs sm:text-sm text-[#C2B6D6] khmer-body">
                {isKm ? "សូមគោរពអញ្ជើញ ៖ " : "Cordially Invited — "}
                <span className="font-semibold text-[#FDFED2]">{guestName}</span>
              </p>
            </motion.div>
          )}

          {/* Classic Letterpress Three-Column Date Ledger on Royal Blue Silk */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.95, delay: 0.88, ease: EASE_EDITORIAL }}
            className="w-full max-w-[420px] flex flex-col items-center"
          >
            <div className="w-full grid grid-cols-[1fr_auto_1fr] items-center gap-4 sm:gap-6 py-3 border-y border-[#FDFED2]/20">
              <div className="text-right">
                <p className="font-[family-name:var(--font-cinzel)] text-[11px] sm:text-xs tracking-[0.22em] uppercase text-[#BDE0F4]/90">
                  {INVITATION_DATA.eventDate.dayOfWeekEn}
                </p>
                <p className="khmer-body text-xs sm:text-sm text-[#FDFED2]/90">
                  {INVITATION_DATA.eventDate.dayOfWeekKm}
                </p>
              </div>

              <div className="px-4 sm:px-5 border-x border-[#E2C278]/45">
                <span className="font-[family-name:var(--font-cormorant)] text-4xl sm:text-5xl font-light text-foil-on-navy leading-none">
                  10
                </span>
              </div>

              <div className="text-left">
                <p className="font-[family-name:var(--font-cinzel)] text-[11px] sm:text-xs tracking-[0.22em] uppercase text-[#BDE0F4]/90">
                  January 2027
                </p>
                <p className="khmer-body text-xs sm:text-sm text-[#FDFED2]/90">
                  ខែមករា ឆ្នាំ២០២៧
                </p>
              </div>
            </div>

            <p className="mt-4 text-xs sm:text-sm text-[#E2E9B8]/90 khmer-body">
              {isKm
                ? INVITATION_DATA.venue.regionKm
                : INVITATION_DATA.venue.regionEn}
            </p>
          </motion.div>
        </motion.div>

        {/* Quiet Editorial Scroll Hairline */}
        <motion.a
          href="#families"
          initial={{ opacity: 0 }}
          animate={isOpen ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.9, delay: 1.05 }}
          className="relative z-10 mt-10 inline-flex flex-col items-center gap-2 text-[#FDFED2]/65 hover:text-[#FDFED2] transition-colors"
        >
          <span
            className={
              isKm
                ? "text-xs khmer-body"
                : "font-[family-name:var(--font-cinzel)] text-[10px] tracking-[0.28em] uppercase"
            }
          >
            {isKm ? "អូសចុះក្រោម" : "Scroll"}
          </span>
          <motion.span
            animate={{ scaleY: [0.45, 1, 0.45], opacity: [0.35, 0.95, 0.35] }}
            transition={{ duration: 2.3, repeat: Infinity, ease: "easeInOut" }}
            className="block w-px h-9 origin-top bg-gradient-to-b from-[#E2C278] to-transparent"
          />
        </motion.a>
      </motion.div>
    </section>
  );
}
