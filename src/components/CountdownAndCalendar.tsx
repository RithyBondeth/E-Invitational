"use client";

import { useEffect, useState, type MouseEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
} from "motion/react";
import {
  INVITATION_DATA,
  buildGoogleCalendarUrl,
  buildIcsContent,
  toKhmerDigits,
  type Language,
} from "@/lib/invitation-data";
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
          className="font-[family-name:var(--font-cormorant)] text-4xl sm:text-5xl font-light tabular-nums text-[#FDFED2] leading-none"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

/**
 * Act IV — Royal Navy Linen Velvet Interlude with live pointer-reactive champagne sheen,
 * expanding gold horizon lines, slot-rolling digits, and radiating ripples on Sunday 10.
 */
export function CountdownAndCalendar({ lang }: { lang: Language }) {
  const isKm = lang === "km";
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  const glowX = useMotionValue(50);
  const glowY = useMotionValue(35);
  const velvetGlow = useMotionTemplate`radial-gradient(circle 340px at ${glowX}% ${glowY}%, rgba(253, 254, 210, 0.085), transparent 72%)`;

  useEffect(() => {
    setTimeLeft(calculateTimeLeft());
    const id = window.setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    glowX.set(((e.clientX - rect.left) / rect.width) * 100);
    glowY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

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
      tint: "#C2B6D6",
    },
    {
      key: "hours",
      value: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--",
      labelKm: "ម៉ោង",
      labelEn: "Hours",
      tint: "#FDFED2",
    },
    {
      key: "minutes",
      value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--",
      labelKm: "នាទី",
      labelEn: "Minutes",
      tint: "#BDE0F4",
    },
    {
      key: "seconds",
      value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--",
      labelKm: "វិនាទី",
      labelEn: "Seconds",
      tint: "#E2E9B8",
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
    <section
      id="save-the-date"
      onMouseMove={handleMove}
      className="relative scroll-mt-12 navy-linen-surface text-[#FDFED2] px-6 py-20 sm:py-28 border-y border-[#E2C278]/35 overflow-hidden"
    >
      {/* Pointer-reactive warm champagne silk spotlight on woven navy linen */}
      <motion.div
        aria-hidden="true"
        style={{ background: velvetGlow }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Expanding top & bottom horizon hairlines */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1.15, ease: EASE_EDITORIAL }}
        className="pointer-events-none origin-center absolute inset-x-0 top-2.5 h-px bg-[#FDFED2]/16"
      />
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1.15, ease: EASE_EDITORIAL }}
        className="pointer-events-none origin-center absolute inset-x-0 bottom-2.5 h-px bg-[#FDFED2]/16"
      />

      <div className="relative z-10 mx-auto max-w-[780px] text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
        >
          <p className="font-[family-name:var(--font-cinzel)] text-[10px] sm:text-[11px] tracking-[0.36em] uppercase text-[#E2C278]">
            Save The Date
          </p>
          <h2 className="mt-2 khmer-display text-2xl sm:text-3xl text-foil-on-navy">
            {isKm ? "រាប់ថយក្រោយដល់ថ្ងៃសិរីមង្គល" : "Counting Down to Our Day"}
          </h2>
          <p className="mt-1 text-sm sm:text-base text-[#BDE0F4]/90 khmer-body">
            {isKm
              ? INVITATION_DATA.eventDate.fullKm
              : INVITATION_DATA.eventDate.fullEn}
          </p>
        </motion.div>

        {/* Staggered Unboxed Editorial Countdown Strip */}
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
                    : "font-[family-name:var(--font-cinzel)] tracking-[0.22em] uppercase"
                }`}
                style={{ color: u.tint }}
              >
                {isKm ? u.labelKm : u.labelEn}
              </span>
            </motion.div>
          ))}
        </div>

        <KhmerCrestDivider tone="dark" className="my-10" />

        {/* Heirloom January 2027 Calendar with Radiating Golden Halo on Day 10 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
          className="mx-auto max-w-[360px]"
        >
          <div className="flex items-baseline justify-between pb-3 mb-4 border-b border-[#E2C278]/25">
            <span className="khmer-body text-sm sm:text-base text-[#FDFED2]">
              {isKm ? "ខែមករា ឆ្នាំ២០២៧" : "January 2027"}
            </span>
            <span className="font-[family-name:var(--font-cinzel)] text-[10px] tracking-[0.28em] uppercase text-[#C2B6D6]">
              10 · 01 · 2027
            </span>
          </div>

          <div className="grid grid-cols-7 gap-1 text-[11px] text-[#E2C278]/85 mb-2">
            {(isKm ? weekdaysKm : weekdaysEn).map((d, i) => (
              <div key={i} className="py-1 khmer-body">
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-y-1.5 text-xs sm:text-sm">
            {jan2027Days.map((day, idx) => {
              if (day === null) return <div key={`empty-${idx}`} />;
              const isTarget = day === 10;
              return (
                <div
                  key={day}
                  className={`relative h-9 w-9 mx-auto flex items-center justify-center rounded-full tabular-nums ${
                    isTarget
                      ? "bg-[#FDFED2] text-[#212739] font-bold shadow-[0_0_24px_rgba(253,254,210,0.62)]"
                      : "text-[#FDFED2]/72"
                  }`}
                >
                  {isTarget && (
                    <>
                      <span
                        aria-hidden="true"
                        className="absolute -inset-1.5 rounded-full border border-[#E2C278]/85"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute -inset-2 rounded-full border border-[#FDFED2]/60 animate-wax-ripple"
                      />
                    </>
                  )}
                  <span className="relative z-10 khmer-body">
                    {isKm ? toKhmerDigits(day) : day}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Refined Save-the-Date Actions */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.1, ease: EASE_EDITORIAL }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5"
        >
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
                  : "font-[family-name:var(--font-cinzel)] tracking-[0.18em] uppercase"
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
                  : "font-[family-name:var(--font-cinzel)] tracking-[0.18em] uppercase"
              }
            >
              {isKm ? "ទាញយកប្រតិទិន (.ics)" : "Apple / Outlook (.ics)"}
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
