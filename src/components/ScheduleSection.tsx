"use client";

import { useRef } from "react";
import { motion, useScroll, useReducedMotion, useTransform } from "motion/react";
import { INVITATION_DATA, type Language } from "@/lib/invitation-data";
import { ScrollReveal } from "./ScrollReveal";
import { KhmerCrestDivider } from "./KhmerOrnaments";

const EASE_EDITORIAL = [0.19, 1, 0.22, 1] as const;

export function ScheduleSection({ lang }: { lang: Language }) {
  const isKm = lang === "km";
  const trackRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 74%", "end 54%"],
  });

  const reduced = useReducedMotion();
  const lineY = useTransform(scrollYProgress, [0, 1], ["-100%", "0%"]);

  return (
    <section
      id="schedule"
      className="relative scroll-mt-12 px-6 py-20 sm:py-28 overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-[740px]">
        <ScrollReveal className="text-center">
          <p className="font-ceremonial text-[10px] sm:text-[11px] tracking-[0.34em] uppercase text-[#8C661C]">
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
          <KhmerCrestDivider tone="light" className="mt-7 mb-8" />
        </ScrollReveal>

        <div ref={trackRef} className="relative pl-7 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3 top-3 bottom-3 w-5 -translate-x-1/2 overflow-hidden"
          >
            <div className="mx-auto h-full w-px bg-[#212739]/12">
              <motion.div
                className="relative h-full bg-[#b88e37]"
                style={reduced ? undefined : { y: lineY }}
              >
                {!reduced && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 size-1.5 rounded-full bg-[#cca462] shadow-[0_0_8px_#bd9142]" />
                )}
              </motion.div>
            </div>
          </div>

          <ol className="divide-y divide-[#212739]/12">
            {INVITATION_DATA.schedule.map((item) => {
              const [time, period] = item.timeEn.split(" ");
              return (
                <li
                  key={item.id}
                  className={`relative py-8 sm:py-10 ${
                    item.auspicious
                      ? "-mx-3 px-3 sm:-mx-5 sm:px-5 bg-[#bb8d34]/[.055] border-y border-[#B88E37]/28"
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
                      delay: 0.08,
                      ease: EASE_EDITORIAL,
                    }}
                    className={`absolute top-10 sm:top-12 -translate-x-1/2 ${
                      item.auspicious
                        ? "-left-[8px] sm:-left-[16px] h-3 w-3 bg-[#B88E37] ring-4 ring-[#FDFED2]"
                        : "-left-[20px] sm:-left-[36px] h-2.5 w-2.5 bg-[#FAF6E9] border border-[#B88E37]"
                    }`}
                  />

                  <ScrollReveal className="grid grid-cols-1 sm:grid-cols-[155px_1fr] gap-2 sm:gap-8 items-baseline">
                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-serif text-4xl sm:text-[2.75rem] text-foil-on-cream leading-tight">
                          {time}
                        </span>
                        <span className="font-ceremonial text-xs tracking-widest text-[#8C661C]">
                          {period}
                        </span>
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
                      <p className={isKm ? "mt-1 font-serif text-lg italic text-[#8C661C]" : "mt-1 khmer-body text-base text-[#8C661C]"}>
                        {isKm ? item.titleEn : item.titleKm}
                      </p>
                      <p className="mt-2.5 text-sm sm:text-base text-[#212739]/74 khmer-body leading-relaxed">
                        {isKm ? item.subtitleKm : item.subtitleEn}
                      </p>
                    </div>
                  </ScrollReveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
