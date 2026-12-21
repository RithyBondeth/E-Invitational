"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import {
  INVITATION_DATA,
  buildGoogleCalendarUrl,
  buildIcsContent,
  toKhmerDigits,
  type Language,
} from "@/lib/invitation-data";
import { ScrollReveal } from "./ScrollReveal";
import { KhmerCrestDivider } from "./KhmerOrnaments";

const EASE_EDITORIAL = [0.19, 1, 0.22, 1] as const;

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(): TimeLeft {
  const target = new Date(INVITATION_DATA.eventDate.isoStart).getTime();
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function EditorialDigit({ value }: { value: string }) {
  return (
    <div className="relative h-14 sm:h-16 overflow-hidden flex items-center justify-center">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={value}
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -12, opacity: 0 }}
          transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
          className="font-serif text-4xl sm:text-5xl font-light tabular-nums text-[#FDFED2] leading-none"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

export function CountdownAndCalendar({ lang }: { lang: Language }) {
  const isKm = lang === "km";
  const section = useRef<HTMLElement>(null);
  const eventDay = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start end", "start 0.5"],
  });
  const clipPath = useTransform(scrollYProgress, [0, 1], [
    "inset(0% 15% round 20vw 20vw 0vw 0vw)",
    "inset(0% 0% round 0vw 0vw 0vw 0vw)",
  ], { ease: (t) => 1 - (1 - t) ** 2 });
  const { scrollYProgress: dateRing } = useScroll({
    target: eventDay,
    offset: ["center 94%", "center 65%"],
  });
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(calculateTimeLeft());
    const id = window.setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleDownloadIcs = () => {
    const content = buildIcsContent();
    const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Engagement-Sokponleu-Morokot-2027-01-10.ics";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const units = [
    {
      key: "days",
      value: timeLeft ? String(timeLeft.days).padStart(2, "0") : "--",
      labelKm: "ថ្ងៃ",
      labelEn: "Days",
    },
    {
      key: "hours",
      value: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--",
      labelKm: "ម៉ោង",
      labelEn: "Hours",
    },
    {
      key: "minutes",
      value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--",
      labelKm: "នាទី",
      labelEn: "Minutes",
    },
    {
      key: "seconds",
      value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--",
      labelKm: "វិនាទី",
      labelEn: "Seconds",
    },
  ];

  const weekdaysEn = ["S", "M", "T", "W", "T", "F", "S"];
  const weekdaysKm = ["អា", "ច", "អ", "ព", "ព្រ", "សុ", "ស"];
  const jan2027Days: (number | null)[] = [
    null,
    null,
    null,
    null,
    null,
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12,
    13,
    14,
    15,
    16,
    17,
    18,
    19,
    20,
    21,
    22,
    23,
    24,
    25,
    26,
    27,
    28,
    29,
    30,
    31,
  ];

  return (
    <motion.section
      id="save-the-date"
      ref={section}
      style={reduced ? undefined : { clipPath }}
      className="relative scroll-mt-12 night-calendar text-[#FDFED2] px-6 py-20 sm:py-28 border-y border-[#E2C278]/35 overflow-hidden"
    >
      <div className="silk" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-[780px] text-center">
        <ScrollReveal>
          <p className="font-ceremonial text-[10px] sm:text-[11px] tracking-[0.36em] uppercase text-[#E2C278]">
            Save The Date
          </p>
          <h2 className="mt-2 khmer-display text-2xl sm:text-3xl text-foil-on-navy">
            {isKm ? "រាប់ថយក្រោយដល់ថ្ងៃសិរីមង្គល" : "Counting Down to Our Day"}
          </h2>
          <p className="mt-1 text-sm sm:text-base text-[#fff6e4]/90 khmer-body">
            {isKm
              ? INVITATION_DATA.eventDate.fullKm
              : INVITATION_DATA.eventDate.fullEn}
          </p>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-4 divide-x divide-[#E2C278]/25 border-y border-[#E2C278]/25 py-6 sm:py-8">
          {units.map((u, idx) => (
            <motion.div
              key={u.key}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: idx * 0.08, ease: EASE_EDITORIAL }}
              className="px-2 flex flex-col items-center"
            >
              <EditorialDigit value={isKm ? toKhmerDigits(u.value) : u.value} />
              <span
                className={`mt-2 text-[11px] sm:text-xs ${
                  isKm
                    ? "khmer-body"
                    : "font-ceremonial tracking-[0.22em] uppercase"
                }`}
                style={{ color: "var(--champagne)" }}
              >
                {isKm ? u.labelKm : u.labelEn}
              </span>
            </motion.div>
          ))}
        </div>

        <KhmerCrestDivider tone="dark" className="my-10" />

        <ScrollReveal from="paper" className="mx-auto max-w-[360px]">
          <div className="flex items-baseline justify-between pb-3 mb-4 border-b border-[#E2C278]/25">
            <span className="khmer-body text-sm sm:text-base text-[#FDFED2]">
              {isKm ? "ខែមករា ឆ្នាំ២០២៧" : "January 2027"}
            </span>
            <span className="font-ceremonial text-[10px] tracking-[0.28em] uppercase text-[#ebd2a2]">
              10 · 01 · 2027
            </span>
          </div>

          <div className="grid grid-cols-7 gap-1 text-sm text-[#E2C278] mb-2">
            {(isKm ? weekdaysKm : weekdaysEn).map((d, i) => (
              <div key={i} className="py-1 khmer-body">
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-y-1.5 text-sm sm:text-base">
            {jan2027Days.map((day, idx) => {
              if (day === null) return <div key={`empty-${idx}`} />;
              const isTarget = day === 10;
              return (
                <div
                  key={day}
                  ref={isTarget ? eventDay : undefined}
                  className={`relative h-9 w-9 mx-auto flex items-center justify-center rounded-full tabular-nums ${
                    isTarget
                      ? "bg-[#ebd2a2] text-[#111b30] font-bold"
                      : "text-[#fff6e4]/90"
                  }`}
                >
                  {isTarget && (
                    <svg
                      viewBox="0 0 56 56"
                      className="absolute -inset-2.5 size-14"
                      aria-hidden="true"
                    >
                      <motion.path
                        d="M41 9C29 -1 3 10 4 31C5 59 50 53 51 26C52 2 18 3 9 19"
                        fill="none"
                        stroke="var(--champagne)"
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        style={reduced ? undefined : { pathLength: dateRing }}
                      />
                    </svg>
                  )}
                  <span className="relative z-10 khmer-body">
                    {isKm ? toKhmerDigits(day) : day}
                  </span>
                </div>
              );
            })}
          </div>
        </ScrollReveal>

        <ScrollReveal className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <a
            href={buildGoogleCalendarUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="cream-on-navy-btn foil-glance w-full sm:w-auto rounded-full px-8 py-3.5 text-xs sm:text-sm font-semibold"
          >
            <span
              className={
                isKm
                  ? "khmer-body"
                  : "font-ceremonial tracking-[0.1em] uppercase"
              }
            >
              {isKm ? "រក្សាទុកក្នុង Google Calendar" : "Add to Google Calendar"}
            </span>
          </a>

          <button
            type="button"
            onClick={handleDownloadIcs}
            className="w-full sm:w-auto rounded-full border border-[#FDFED2]/35 px-8 py-3.5 text-xs sm:text-sm text-[#FDFED2] hover:border-[#FDFED2] hover:bg-[#FDFED2]/10 transition-colors cursor-pointer"
          >
            <span
              className={
                isKm
                  ? "khmer-body"
                  : "font-ceremonial tracking-[0.1em] uppercase"
              }
            >
              {isKm ? "ទាញយកប្រតិទិន (.ics)" : "Apple / Outlook (.ics)"}
            </span>
          </button>
        </ScrollReveal>
      </div>
    </motion.section>
  );
}
