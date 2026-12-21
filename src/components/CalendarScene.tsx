"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import { INVITATION_DATA, toKhmerDigits, type Language } from "@/lib/invitation-data";

const WEEKDAYS = {
  en: ["S", "M", "T", "W", "T", "F", "S"],
  km: ["អា", "ច", "អ", "ព", "ព្រ", "សុ", "ស"],
};
const FIRST_COLUMN = 6; // 1 January 2027 is a Friday
const DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const EVENT_DAY = 10;

/** The month fades in once, then a ring is drawn around the day. */
export function CalendarScene({ lang }: { lang: Language }) {
  const month = useRef<HTMLDivElement>(null);
  const shown = useInView(month, { once: true, amount: 0.45 });
  const isKm = lang === "km";
  const { eventDate } = INVITATION_DATA;

  return (
    <div ref={month} className="month" data-shown={shown}>
      <div className="flex items-baseline justify-between pb-3 mb-3 border-b border-[#E2C278]/30">
        <span className="khmer-body text-base text-[#FDFED2]">{isKm ? "ខែមករា ឆ្នាំ២០២៧" : "January 2027"}</span>
        <span className="font-ceremonial text-xs tracking-[0.2em] text-[#ebd2a2]">{isKm ? eventDate.shortKm : eventDate.shortEn}</span>
      </div>
      <div className="month-grid text-sm text-[#E2C278]">
        {WEEKDAYS[lang].map((name, i) => <span key={i} className="khmer-body">{name}</span>)}
      </div>
      <div className="month-grid mt-2">
        {DAYS.map((day) => (
          <div key={day} className={day === EVENT_DAY ? "day day-event" : "day"}
            style={day === 1 ? { gridColumnStart: FIRST_COLUMN } : undefined}>
            {day === EVENT_DAY && (
              <svg className="day-ring" viewBox="0 0 56 56" aria-hidden="true">
                <path pathLength={1} d="M41 9C29 -1 3 10 4 31C5 59 50 53 51 26C52 2 18 3 9 19" />
              </svg>
            )}
            <span>{isKm ? toKhmerDigits(day) : day}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
