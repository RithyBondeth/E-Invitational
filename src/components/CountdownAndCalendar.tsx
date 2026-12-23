"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  INVITATION_DATA,
  toKhmerDigits,
  type Language,
} from "@/lib/invitation-data";
import { watchVisible } from "@/lib/scroll-scene";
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
    <div className="relative h-14 sm:h-16 flex items-center justify-center overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: -14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 14, opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
          className="font-serif text-4xl sm:text-5xl font-light tabular-nums text-[#FDFED2] leading-none"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

/** Isolated countdown clock that ticks only while visible on screen. */
function CountdownGrid({ isKm }: { isKm: boolean }) {
  const gridRef = useRef<HTMLDivElement>(null);
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    setTimeLeft(calculateTimeLeft());
    let timer = 0;
    const stop = () => {
      if (timer) {
        window.clearInterval(timer);
        timer = 0;
      }
    };
    const unwatch = watchVisible(el, (visible) => {
      stop();
      if (visible) {
        setTimeLeft(calculateTimeLeft());
        timer = window.setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
      }
    });
    return () => {
      stop();
      unwatch();
    };
  }, []);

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
    <div
      ref={gridRef}
      className="mt-10 grid grid-cols-4 divide-x divide-[#E2C278]/25 border-y border-[#E2C278]/25 py-6 sm:py-8"
    >
      {units.map((u, idx) => (
        <motion.div
          key={u.key}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: idx * 0.08, ease: EASE_EDITORIAL }}
          className="px-2 flex flex-col items-center"
        >
          <EditorialDigit value={isKm ? toKhmerDigits(u.value) : u.value} />
          <span
            className={`mt-2 text-[11px] sm:text-xs ${
              isKm ? "khmer-body" : "font-ceremonial tracking-[0.22em] uppercase"
            }`}
            style={{ color: "var(--champagne)" }}
          >
            {isKm ? u.labelKm : u.labelEn}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

export function CountdownAndCalendar({ lang }: { lang: Language }) {
  const isKm = lang === "km";

  return (
    <section
      id="save-the-date"
      className="relative scroll-mt-12 pb-24 sm:pb-32 night-calendar text-[#FDFED2] border-y border-[#E2C278]/35 overflow-clip"
    >
      <div className="silk" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-[780px] px-6 pt-24 sm:pt-32 text-center">
        <ScrollReveal>
          <p className="font-ceremonial text-[10px] sm:text-[11px] tracking-[0.36em] uppercase text-[#E2C278]">
            Save The Date
          </p>
          <h2 className="mt-2 khmer-display text-2xl sm:text-3xl text-[#FDFED2]">
            <Words
              lang={lang}
              className="text-foil-on-navy"
              text={isKm ? "រាប់ថយក្រោយដល់ថ្ងៃសិរីមង្គល" : "Counting Down to Our Day"}
            />
          </h2>
          <p className="mt-1 text-sm sm:text-base text-[#fff6e4]/90 khmer-body">
            {isKm ? INVITATION_DATA.eventDate.fullKm : INVITATION_DATA.eventDate.fullEn}
          </p>
        </ScrollReveal>

        <CountdownGrid isKm={isKm} />
      </div>

      <CalendarScene lang={lang} />
    </section>
  );
}
