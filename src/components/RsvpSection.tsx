"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Language } from "@/lib/invitation-data";
import { KhmerCrestDivider } from "./KhmerOrnaments";

const EASE_EDITORIAL = [0.19, 1, 0.22, 1] as const;

export interface RsvpEntry {
  id: string;
  name: string;
  attending: "yes" | "no";
  guests: number;
  message: string;
  createdAt: string;
}

interface RsvpSectionProps {
  lang: Language;
  defaultGuestName?: string;
}

const CELEBRATION_PETALS = Array.from({ length: 14 }, (_, idx) => {
  const angle = (idx / 14) * Math.PI * 2;
  const radius = 74 + (idx % 3) * 28;
  const colors = ["#C2B6D6", "#FDFED2", "#BDE0F4", "#E2E9B8", "#D4AF37"];
  return {
    id: idx,
    tx: Math.cos(angle) * radius,
    ty: Math.sin(angle) * radius - 10,
    rot: (angle * 180) / Math.PI + 60,
    color: colors[idx % colors.length],
  };
});

/**
 * Act VII — Printed Letterpress RSVP Reply Card with sliding spring pill selectors
 * and celebratory pastel-and-gold petal bloom on confirmation.
 */
export function RsvpSection({ lang, defaultGuestName }: RsvpSectionProps) {
  const isKm = lang === "km";

  const [name, setName] = useState(defaultGuestName ?? "");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState(1);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [entries, setEntries] = useState<RsvpEntry[]>([]);

  useEffect(() => {
    if (defaultGuestName) setName(defaultGuestName);
  }, [defaultGuestName]);

  useEffect(() => {
    let active = true;
    fetch("/api/rsvp")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.entries) setEntries(data.entries);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    if (!trimmedName) {
      setError(
        isKm
          ? "សូមមេត្តាបញ្ចូលឈ្មោះរបស់លោកអ្នក"
          : "Please enter your name before sending."
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          attending,
          guests: attending === "yes" ? guests : 0,
          message: message.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Unable to submit RSVP");

      if (data?.entry) {
        setEntries((prev) => [data.entry, ...prev]);
      }
      setSubmitted(true);
      setMessage("");
    } catch {
      setError(
        isKm
          ? "មិនអាចផ្ញើទិន្នន័យបានទេ សូមសាកល្បងម្តងទៀត"
          : "Could not send right now. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="rsvp"
      className="relative scroll-mt-12 px-4 sm:px-6 py-20 sm:py-28 overflow-hidden border-t border-[#212739]/8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 65% at 50% 45%, rgba(194,182,214,0.26) 0%, rgba(253,254,210,0.34) 50%, transparent 80%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.95, ease: EASE_EDITORIAL }}
        className="relative z-10 mx-auto max-w-[680px]"
      >
        <div className="relative cotton-card-stock border border-[#B88E37]/45 px-7 py-12 sm:px-14 sm:py-16 shadow-[0_28px_75px_-34px_rgba(33,39,57,0.32)] overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-2.5 border border-[#212739]/10 pointer-events-none"
          />

          <div className="relative z-10 text-center">
            <p className="font-[family-name:var(--font-cinzel)] text-[10px] sm:text-[11px] tracking-[0.34em] uppercase text-[#8C661C]">
              Répondez S&apos;il Vous Plaît
            </p>
            <h2 className="mt-2 khmer-display text-2xl sm:text-3xl text-[#212739]">
              {isKm ? "បញ្ជាក់ការចូលរួម និងជូនពរជ័យ" : "Attendance & Wishes"}
            </h2>
            <p className="mt-2 max-w-[460px] mx-auto text-sm text-[#212739]/72 khmer-body">
              {isKm
                ? "វត្តមានដ៏ឧត្តុង្គឧត្តម និងពាក្យជូនពររបស់លោកអ្នក គឺជាកិត្តិយសដ៏ធំធេងសម្រាប់គ្រួសារយើងខ្ញុំ"
                : "Your gracious presence and heartfelt blessings mean the world to both families."}
            </p>
            <KhmerCrestDivider tone="light" className="my-8" />
          </div>

          <div className="relative z-10 mx-auto max-w-[480px]">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="rsvp-done"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
                  className="relative py-8 text-center space-y-3"
                >
                  {/* Celebratory pastel-and-gold petal bloom */}
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    {CELEBRATION_PETALS.map((p) => (
                      <motion.span
                        key={p.id}
                        initial={{ x: 0, y: 0, scale: 0.2, opacity: 1 }}
                        animate={{
                          x: p.tx,
                          y: p.ty,
                          scale: [0.3, 1.05, 0.2],
                          opacity: [1, 0.9, 0],
                          rotate: [p.rot, p.rot + 60],
                        }}
                        transition={{ duration: 1.05, ease: EASE_EDITORIAL }}
                        style={{ backgroundColor: p.color }}
                        className="absolute w-2 h-4 rounded-full"
                      />
                    ))}
                  </div>

                  <p className="font-[family-name:var(--font-cinzel)] text-[11px] tracking-[0.3em] uppercase text-[#8C661C]">
                    Recorded With Gratitude
                  </p>
                  <h3 className="khmer-display text-xl sm:text-2xl text-[#212739]">
                    {isKm ? "សូមអរគុណដ៏ជ្រាលជ្រៅ" : "Thank You Warmly"}
                  </h3>
                  <p className="text-sm text-[#212739]/75 khmer-body">
                    {isKm
                      ? "យើងខ្ញុំបានទទួលការបញ្ជាក់ និងពាក្យជូនពរដ៏ប្រសើររបស់លោកអ្នករួចរាល់ហើយ។"
                      : "Your RSVP and warm wishes have been lovingly recorded."}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="cream-outline-btn mt-4 rounded-full px-6 py-2.5 text-xs font-medium cursor-pointer khmer-body"
                  >
                    {isKm ? "ផ្ញើពាក្យជូនពរបន្ថែម" : "Send Another Note"}
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="rsvp-form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-7"
                >
                  <div className="text-left">
                    <label
                      htmlFor="guest-name"
                      className={`block text-xs text-[#8C661C] mb-1.5 ${
                        isKm
                          ? "khmer-body font-medium"
                          : "font-[family-name:var(--font-cinzel)] tracking-[0.2em] uppercase"
                      }`}
                    >
                      {isKm ? "ឈ្មោះភ្ញៀវកិត្តិយស *" : "Honored Guest Name *"}
                    </label>
                    <input
                      id="guest-name"
                      type="text"
                      required
                      maxLength={80}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={
                        isKm ? "ឧ. លោក សុភា និងគ្រួសារ" : "e.g., Sophea & Family"
                      }
                      className="w-full border-b border-[#212739]/25 bg-transparent py-2.5 text-base text-[#212739] placeholder:text-[#212739]/35 focus:border-[#212739] focus:outline-none transition-colors khmer-body"
                    />
                  </div>

                  {/* Attendance Selector with Smooth Spring Pill Glide */}
                  <div className="text-left">
                    <span
                      className={`block text-xs text-[#8C661C] mb-2.5 ${
                        isKm
                          ? "khmer-body font-medium"
                          : "font-[family-name:var(--font-cinzel)] tracking-[0.2em] uppercase"
                      }`}
                    >
                      {isKm ? "ការចូលរួម" : "Attendance"}
                    </span>
                    <div className="grid grid-cols-2 gap-3">
                      {(
                        [
                          {
                            value: "yes",
                            km: "រីករាយនឹងចូលរួម",
                            en: "Joyfully Accepts",
                          },
                          {
                            value: "no",
                            km: "សូមជូនពរពីចម្ងាយ",
                            en: "Sends Warm Wishes",
                          },
                        ] as const
                      ).map((opt) => {
                        const active = attending === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => setAttending(opt.value)}
                            className={`relative rounded-full border px-4 py-3 text-xs sm:text-sm font-medium transition-colors cursor-pointer khmer-body ${
                              active
                                ? "border-[#212739] text-[#FDFED2]"
                                : "border-[#212739]/22 text-[#212739]/75 hover:border-[#212739]/60"
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="rsvp-attending-pill"
                                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                                className="absolute inset-0 rounded-full bg-[#212739] shadow-md -z-10"
                              />
                            )}
                            {isKm ? opt.km : opt.en}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Number of Guests with Smooth Spring Pill Glide */}
                  {attending === "yes" && (
                    <div className="text-left">
                      <span
                        className={`block text-xs text-[#8C661C] mb-2.5 ${
                          isKm
                            ? "khmer-body font-medium"
                            : "font-[family-name:var(--font-cinzel)] tracking-[0.2em] uppercase"
                        }`}
                      >
                        {isKm ? "ចំនួនភ្ញៀវចូលរួម" : "Number of Guests"}
                      </span>
                      <div className="grid grid-cols-5 gap-2">
                        {[1, 2, 3, 4, 5].map((num) => {
                          const active = guests === num;
                          return (
                            <button
                              key={num}
                              type="button"
                              onClick={() => setGuests(num)}
                              className={`relative rounded-full border py-2 text-sm font-medium transition-colors cursor-pointer ${
                                active
                                  ? "border-[#212739] text-[#FDFED2]"
                                  : "border-[#212739]/22 text-[#212739]/75 hover:border-[#212739]/60"
                              }`}
                            >
                              {active && (
                                <motion.span
                                  layoutId="rsvp-guests-pill"
                                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                                  className="absolute inset-0 rounded-full bg-[#212739] -z-10"
                                />
                              )}
                              {num === 5 ? "5+" : num}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="text-left">
                    <label
                      htmlFor="guest-message"
                      className={`block text-xs text-[#8C661C] mb-1.5 ${
                        isKm
                          ? "khmer-body font-medium"
                          : "font-[family-name:var(--font-cinzel)] tracking-[0.2em] uppercase"
                      }`}
                    >
                      {isKm ? "ពាក្យជូនពរដល់គូភ្ជាប់ពាក្យ" : "Heartfelt Wishes"}
                    </label>
                    <textarea
                      id="guest-message"
                      rows={3}
                      maxLength={320}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        isKm
                          ? "សូមជូនពរគូស្វាមីភរិយាថ្មីជួបតែសេចក្តីសុខ សុភមង្គល..."
                          : "Wishing Sokponleu & Morokot a lifetime of love, harmony, and joy..."
                      }
                      className="w-full border-b border-[#212739]/25 bg-transparent py-2.5 text-sm sm:text-base text-[#212739] placeholder:text-[#212739]/35 focus:border-[#212739] focus:outline-none transition-colors resize-none khmer-body"
                    />
                  </div>

                  {error && (
                    <p className="text-xs text-rose-700 text-center khmer-body">{error}</p>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="navy-editorial-btn foil-glance w-full rounded-full px-8 py-3.5 text-xs sm:text-sm font-medium cursor-pointer disabled:opacity-60"
                    >
                      <span
                        className={
                          isKm
                            ? "khmer-body"
                            : "font-[family-name:var(--font-cinzel)] tracking-[0.2em] uppercase"
                        }
                      >
                        {submitting
                          ? isKm
                            ? "កំពុងផ្ញើ..."
                            : "Sending..."
                          : isKm
                            ? "ផ្ញើការបញ្ជាក់ និងពាក្យជូនពរ"
                            : "Confirm Attendance & Send Wishes"}
                      </span>
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Serene Editorial Blessings Ledger */}
        {entries.length > 0 && (
          <div className="mt-14 px-2">
            <p
              className={`text-center text-xs text-[#8C661C] mb-6 ${
                isKm
                  ? "khmer-body font-medium"
                  : "font-[family-name:var(--font-cinzel)] tracking-[0.26em] uppercase"
              }`}
            >
              {isKm ? "ពាក្យជូនពរពីភ្ញៀវកិត្តិយស" : "Notes & Blessings"}
            </p>

            <div className="divide-y divide-[#212739]/12 max-h-[340px] overflow-y-auto">
              {entries.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
                  className="py-5 text-center sm:text-left"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <p className="font-semibold text-sm sm:text-base text-[#212739] khmer-body">
                      {item.name}
                    </p>
                    <span className="text-[11px] text-[#8C661C] khmer-body">
                      {item.attending === "yes"
                        ? isKm
                          ? "រីករាយនឹងចូលរួម"
                          : "Attending"
                        : isKm
                          ? "ផ្ញើពាក្យជូនពរ"
                          : "Warm Wishes"}
                    </span>
                  </div>
                  {item.message && (
                    <p className="mt-2 font-[family-name:var(--font-cormorant)] text-base sm:text-lg italic text-[#212739]/80 leading-relaxed khmer-body">
                      &ldquo;{item.message}&rdquo;
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
}
