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
import { CalendarScene } from "./CalendarScene";
import { Words } from "./Words";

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
    <div className="relative h-14 sm:h-16 [perspective:240px] flex items-center justify-center">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={value}
          initial={{ y: -22, rotateX: 88, opacity: 0 }}
          animate={{ y: 0, rotateX: 0, opacity: 1 }}
          exit={{ y: 22, rotateX: -88, opacity: 0 }}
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
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start end", "start 0.5"],
  });
  const clipPath = useTransform(scrollYProgress, [0, 1], [
    "inset(0% 15% round 20vw 20vw 0vw 0vw)",
    "inset(0% 0% round 0vw 0vw 0vw 0vw)",
  ], { ease: (t) => 1 - (1 - t) ** 2 });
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

  return (
    <motion.section
      id="save-the-date"
      ref={section}
      style={reduced ? undefined : { clipPath }}
      className="relative scroll-mt-12 night-calendar text-[#FDFED2] border-y border-[#E2C278]/35 overflow-clip"
    >
      <div className="silk" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-[780px] px-6 pt-24 sm:pt-32 text-center">
        <ScrollReveal>
          <p className="font-ceremonial text-[10px] sm:text-[11px] tracking-[0.36em] uppercase text-[#E2C278]">
            Save The Date
          </p>
          <h2 className="mt-2 khmer-display text-2xl sm:text-3xl text-[#FDFED2]">
            <Words lang={lang} className="text-foil-on-navy" text={isKm ? "រាប់ថយក្រោយដល់ថ្ងៃសិរីមង្គល" : "Counting Down to Our Day"} />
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
              initial={{ opacity: 0, y: 70, rotateX: -80, scale: 0.7 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.1, delay: idx * 0.12, ease: EASE_EDITORIAL }}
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

      </div>

      <CalendarScene lang={lang} />

      <div className="relative z-10 px-6 pt-10 pb-24 sm:pb-32">
        <ScrollReveal className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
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
