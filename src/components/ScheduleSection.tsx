"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { INVITATION_DATA, type Language } from "@/lib/invitation-data";
import { KhmerCrestDivider } from "./KhmerOrnaments";

const EASE_EDITORIAL = [0.19, 1, 0.22, 1] as const;

/**
 * Act V — Scroll-Choreographed Couture Ceremony Itinerary.
 * Features a live scroll-drawn gold thread, blooming diamond milestone nodes,
 * masked sculptural time reveals, and a soft foil light gleam over the 08:02 AM auspicious hour.
 */
export function ScheduleSection({ lang }: { lang: Language }) {
  const isKm = lang === "km";
  const trackRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 78%", "end 62%"],
  });

  const silkScaleY = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  const numeralParts = [
    { big: "07:30", mer: "AM" },
    { big: "08:02", mer: "AM" },
    { big: "11:00", mer: "AM" },
  ];

  return (
    <section
      id="schedule"
      className="relative scroll-mt-12 px-6 py-20 sm:py-28 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 65% at 20% 45%, rgba(226,233,184,0.34) 0%, rgba(253,254,210,0.28) 46%, transparent 78%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[740px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
          className="text-center"
        >
          <p className="font-[family-name:var(--font-cinzel)] text-[10px] sm:text-[11px] tracking-[0.34em] uppercase text-[#8C661C]">
            Order of the Ceremony
          </p>
          <h2 className="mt-2 khmer-display text-2xl sm:text-3xl text-[#212739]">
            {isKm ? "កម្មវិធីសិរីមង្គលពិធីភ្ជាប់ពាក្យ" : "Ceremony Program"}
          </h2>
          <p className="mt-1 text-sm text-[#212739]/68 khmer-body">
            {isKm
              ? "ថ្ងៃអាទិត្យ ទី១០ ខែមករា ឆ្នាំ២០២៧ · កម្មវិធីពេលព្រឹក"
              : "Sunday, 10 January 2027 · Morning Ceremony"}
          </p>
          <KhmerCrestDivider tone="light" className="mt-7 mb-14" />
        </motion.div>

        <div ref={trackRef} className="relative pl-7 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3 top-3 bottom-3 w-px bg-[#212739]/12"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: silkScaleY }}
            className="origin-top absolute left-2 sm:left-3 top-3 bottom-3 w-[1.5px] bg-gradient-to-b from-[#9E7727] via-[#C9A452] to-[#9E7727]"
          />

          <ol className="divide-y divide-[#212739]/12">
            {INVITATION_DATA.schedule.map((item, idx) => {
              const num = numeralParts[idx];
              return (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.14 }}
                  transition={{
                    duration: 0.9,
                    delay: idx * 0.08,
                    ease: EASE_EDITORIAL,
                  }}
                  className={`relative py-8 sm:py-10 ${
                    item.auspicious
                      ? "-mx-3 px-3 sm:-mx-5 sm:px-5 bg-gradient-to-r from-[#FDFED2]/60 via-[#C2B6D6]/20 to-transparent border-y border-[#B88E37]/28 foil-glance"
                      : ""
                  }`}
                >
                  {/* Blooming diamond marker on the gold silk thread */}
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0, rotate: 45 }}
                    whileInView={{ scale: 1, rotate: 45 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.12 + idx * 0.06,
                      ease: EASE_EDITORIAL,
                    }}
                    className={`absolute top-10 sm:top-12 -translate-x-1/2 ${
                      item.auspicious
                        ? "-left-[8px] sm:-left-[16px] h-3 w-3 bg-[#B88E37] ring-4 ring-[#FDFED2]"
                        : "-left-[20px] sm:-left-[36px] h-2.5 w-2.5 bg-[#FAF6E9] border border-[#B88E37]"
                    }`}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-[155px_1fr] gap-2 sm:gap-8 items-baseline">
                    {/* Masked Sculptural Time Column */}
                    <div>
                      <div className="overflow-hidden">
                        <motion.div
                          initial={{ y: "90%", opacity: 0 }}
                          whileInView={{ y: "0%", opacity: 1 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{
                            duration: 0.85,
                            delay: 0.06,
                            ease: EASE_EDITORIAL,
                          }}
                          className="flex items-baseline gap-1.5"
                        >
                          <span className="font-[family-name:var(--font-cormorant)] text-4xl sm:text-[2.75rem] font-light text-foil-on-cream leading-none">
                            {num.big}
                          </span>
                          <span className="font-[family-name:var(--font-cinzel)] text-[10px] tracking-[0.2em] text-[#8C661C]">
                            {num.mer}
                          </span>
                        </motion.div>
                      </div>
                      <p className="mt-1 text-xs text-[#212739]/65 khmer-body">
                        {item.timeKm}
                      </p>
                      {item.auspicious && (
                        <p className="mt-1.5 inline-block text-[11px] font-medium text-[#8C661C] border-b border-[#B88E37]/55 pb-0.5 khmer-body">
                          {isKm ? "វេលាមង្គល" : "Auspicious Hour"}
                        </p>
                      )}
                    </div>

                    {/* Ceremony Title & Description */}
                    <div>
                      <h3 className="khmer-body text-lg sm:text-xl font-semibold text-[#212739]">
                        {isKm ? item.titleKm : item.titleEn}
                      </h3>
                      <p className="font-[family-name:var(--font-cormorant)] text-base sm:text-lg italic text-[#8C661C] mt-0.5">
                        {isKm ? item.titleEn : item.titleKm}
                      </p>
                      <p className="mt-2.5 text-xs sm:text-sm text-[#212739]/74 khmer-body leading-relaxed">
                        {isKm ? item.subtitleKm : item.subtitleEn}
                      </p>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
