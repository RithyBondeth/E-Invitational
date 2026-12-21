"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { INVITATION_DATA, type Language } from "@/lib/invitation-data";
import { KhmerCrestDivider } from "./KhmerOrnaments";

const EASE_EDITORIAL = [0.19, 1, 0.22, 1] as const;

/**
 * Act III — Mirror-Converging Families Blessing Spread.
 * Groom's & Bride's parents glide gently inward from left & right around a live
 * scroll-drawn vertical gold hairline, uniting into Sokponleu & Morokot.
 */
export function FamiliesSection({ lang }: { lang: Language }) {
  const isKm = lang === "km";
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 85%", "center 45%"],
  });

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
  });
  const mistY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section
      id="families"
      ref={sectionRef}
      className="relative scroll-mt-12 px-6 py-20 sm:py-28 overflow-hidden"
    >
      <motion.div
        aria-hidden="true"
        style={{
          y: mistY,
          background:
            "radial-gradient(ellipse 75% 65% at 50% 45%, rgba(194,182,214,0.24) 0%, rgba(253,254,210,0.36) 45%, transparent 78%)",
        }}
        className="pointer-events-none absolute inset-0 will-change-transform"
      />

      <div className="relative z-10 mx-auto max-w-[740px] text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
        >
          <p className="font-[family-name:var(--font-cinzel)] text-[10px] sm:text-[11px] tracking-[0.34em] uppercase text-[#8C661C]">
            By the Blessings of Both Families
          </p>
          <h2 className="mt-2 khmer-display text-2xl sm:text-3xl text-[#212739]">
            {isKm ? "សេចក្តីគោរពអញ្ជើញ" : "With Joyful Hearts"}
          </h2>
        </motion.div>

        <KhmerCrestDivider tone="light" className="my-8" />

        {/* Symmetrical Parents Ledger with Mirror Convergence */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-10 sm:gap-12 py-4">
          <motion.span
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="hidden sm:block origin-top absolute left-1/2 top-4 bottom-4 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-[#B88E37]/65 to-transparent"
          />

          {/* Groom's Parents gliding softly from left */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.95, ease: EASE_EDITORIAL }}
            className="space-y-4"
          >
            <p
              className={`text-xs text-[#8C661C] ${
                isKm
                  ? "khmer-body font-medium"
                  : "font-[family-name:var(--font-cinzel)] tracking-[0.22em] uppercase"
              }`}
            >
              {isKm
                ? INVITATION_DATA.parents.groomSide.headingKm
                : INVITATION_DATA.parents.groomSide.headingEn}
            </p>
            <div className="space-y-3">
              <div>
                <p className="khmer-body text-lg sm:text-xl font-semibold text-[#212739]">
                  {INVITATION_DATA.parents.groomSide.fatherKm}
                </p>
                <p className="font-[family-name:var(--font-cormorant)] text-lg text-[#212739]/72">
                  {INVITATION_DATA.parents.groomSide.fatherEn}
                </p>
              </div>
              <p className="text-[10px] text-[#B88E37]">◆</p>
              <div>
                <p className="khmer-body text-lg sm:text-xl font-semibold text-[#212739]">
                  {INVITATION_DATA.parents.groomSide.motherKm}
                </p>
                <p className="font-[family-name:var(--font-cormorant)] text-lg text-[#212739]/72">
                  {INVITATION_DATA.parents.groomSide.motherEn}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Bride's Parents gliding softly from right */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.95, delay: 0.08, ease: EASE_EDITORIAL }}
            className="space-y-4"
          >
            <p
              className={`text-xs text-[#8C661C] ${
                isKm
                  ? "khmer-body font-medium"
                  : "font-[family-name:var(--font-cinzel)] tracking-[0.22em] uppercase"
              }`}
            >
              {isKm
                ? INVITATION_DATA.parents.brideSide.headingKm
                : INVITATION_DATA.parents.brideSide.headingEn}
            </p>
            <div className="space-y-3">
              <div>
                <p className="khmer-body text-lg sm:text-xl font-semibold text-[#212739]">
                  {INVITATION_DATA.parents.brideSide.fatherKm}
                </p>
                <p className="font-[family-name:var(--font-cormorant)] text-lg text-[#212739]/72">
                  {INVITATION_DATA.parents.brideSide.fatherEn}
                </p>
              </div>
              <p className="text-[10px] text-[#B88E37]">◆</p>
              <div>
                <p className="khmer-body text-lg sm:text-xl font-semibold text-[#212739]">
                  {INVITATION_DATA.parents.brideSide.motherKm}
                </p>
                <p className="font-[family-name:var(--font-cormorant)] text-lg text-[#212739]/72">
                  {INVITATION_DATA.parents.brideSide.motherEn}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Respectful Ceremonial Verse */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.95, delay: 0.08, ease: EASE_EDITORIAL }}
          className="mt-10 mx-auto max-w-[580px] text-sm sm:text-base text-[#212739]/82 khmer-body leading-[2.05]"
        >
          {isKm
            ? "មានកិត្តិយសសូមគោរពអញ្ជើញ ឯកឧត្តម លោកជំទាវ លោក លោកស្រី អ្នកនាងកញ្ញា និងភ្ញៀវកិត្តិយសទាំងអស់ អញ្ជើញចូលរួមជាអធិបតី និងជាភ្ញៀវកិត្តិយស ដើម្បីប្រសិទ្ធពរជ័យ សិរីមង្គល វិបុលសុខ មហាប្រសើរ ក្នុងពិធីភ្ជាប់ពាក្យកូនប្រុស កូនស្រីរបស់យើងខ្ញុំ"
            : "Together with their families, warmly request the honor of your presence to share in the joy, blessings, and traditional Cambodian engagement ceremony uniting their beloved children"}
        </motion.p>

        {/* Expanding Gold Rule + Couple Presentation */}
        <div className="mt-11">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.05, ease: EASE_EDITORIAL }}
            className="h-px w-full origin-center bg-gradient-to-r from-transparent via-[#B88E37]/45 to-transparent mb-9"
          />

          <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-5">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
              className="space-y-1"
            >
              <p
                className={`text-xs text-[#8C661C] ${
                  isKm
                    ? "khmer-body"
                    : "font-[family-name:var(--font-cinzel)] tracking-[0.24em] uppercase"
                }`}
              >
                {isKm
                  ? INVITATION_DATA.couple.groom.roleKm
                  : INVITATION_DATA.couple.groom.roleEn}
              </p>
              <p className="khmer-display text-2xl sm:text-[1.75rem] text-[#212739]">
                {INVITATION_DATA.couple.groom.fullKm}
              </p>
              <p className="font-[family-name:var(--font-cormorant)] text-xl text-[#212739]/78">
                {INVITATION_DATA.couple.groom.fullEn}
              </p>
            </motion.div>

            <motion.span
              initial={{ opacity: 0, rotate: -12, scale: 0.8 }}
              whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.95, delay: 0.1, ease: EASE_EDITORIAL }}
              className="font-[family-name:var(--font-cormorant)] italic text-4xl text-[#B88E37] px-2"
            >
              &amp;
            </motion.span>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.9, delay: 0.12, ease: EASE_EDITORIAL }}
              className="space-y-1"
            >
              <p
                className={`text-xs text-[#8C661C] ${
                  isKm
                    ? "khmer-body"
                    : "font-[family-name:var(--font-cinzel)] tracking-[0.24em] uppercase"
                }`}
              >
                {isKm
                  ? INVITATION_DATA.couple.bride.roleKm
                  : INVITATION_DATA.couple.bride.roleEn}
              </p>
              <p className="khmer-display text-2xl sm:text-[1.75rem] text-[#212739]">
                {INVITATION_DATA.couple.bride.fullKm}
              </p>
              <p className="font-[family-name:var(--font-cormorant)] text-xl text-[#212739]/78">
                {INVITATION_DATA.couple.bride.fullEn}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
