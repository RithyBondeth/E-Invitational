"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Check, Copy } from "lucide-react";
import { INVITATION_DATA, type Language } from "@/lib/invitation-data";
import { KhmerCrestDivider } from "./KhmerOrnaments";

const EASE_EDITORIAL = [0.19, 1, 0.22, 1] as const;

/**
 * Act VI — Siem Reap Ceremony Venue & Fine-Art Curtain-Revealed Google Map.
 */
export function VenueSection({ lang }: { lang: Language }) {
  const isKm = lang === "km";
  const [copied, setCopied] = useState(false);

  const handleCopyCoords = async () => {
    try {
      await navigator.clipboard.writeText(
        `${INVITATION_DATA.venue.lat}, ${INVITATION_DATA.venue.lng}`
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <section
      id="venue"
      className="relative scroll-mt-12 px-6 py-20 sm:py-28 overflow-hidden border-t border-[#212739]/8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 65% at 80% 35%, rgba(189,224,244,0.38) 0%, rgba(253,254,210,0.22) 52%, transparent 80%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[760px] text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
        >
          <p className="font-[family-name:var(--font-cinzel)] text-[10px] sm:text-[11px] tracking-[0.34em] uppercase text-[#8C661C]">
            Siem Reap · Kingdom of Cambodia
          </p>
          <h2 className="mt-2 khmer-display text-2xl sm:text-3xl text-[#212739]">
            {isKm ? "ទីតាំងប្រារព្ធពិធី" : "Ceremony Venue"}
          </h2>
          <p className="mt-2 text-base sm:text-lg font-medium text-[#212739] khmer-body">
            {isKm ? INVITATION_DATA.venue.titleKm : INVITATION_DATA.venue.titleEn}
          </p>
          <p className="mt-0.5 text-sm text-[#212739]/70 khmer-body">
            {isKm
              ? INVITATION_DATA.venue.regionKm
              : INVITATION_DATA.venue.regionEn}
          </p>

          <div className="mt-3 flex justify-center">
            <button
              type="button"
              onClick={handleCopyCoords}
              className="inline-flex items-center gap-1.5 text-xs text-[#8C661C] hover:text-[#212739] border-b border-[#B88E37]/40 pb-0.5 transition-colors cursor-pointer"
            >
              <span className="tabular-nums tracking-wider">
                {INVITATION_DATA.venue.coordinatesLabel}
              </span>
              {copied ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Copy className="w-3 h-3 opacity-80" />
              )}
            </button>
          </div>
        </motion.div>

        <KhmerCrestDivider tone="light" className="my-8" />

        {/* Gallery-Matted Map with Fine-Art Curtain Unveil */}
        <motion.div
          initial={{ opacity: 0, clipPath: "inset(10% 0% 10% 0%)", scale: 0.98 }}
          whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.05, ease: EASE_EDITORIAL }}
          className="cotton-card-stock p-2.5 sm:p-3.5 border border-[#B88E37]/42 shadow-[0_26px_65px_-28px_rgba(33,39,57,0.32)]"
        >
          <div className="overflow-hidden border border-[#212739]/12 bg-[#ECE7D8]">
            <iframe
              title="Engagement Ceremony Location in Siem Reap, Cambodia"
              src={INVITATION_DATA.venue.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[300px] sm:h-[370px] w-full border-0"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.12, ease: EASE_EDITORIAL }}
          className="mt-8 flex justify-center"
        >
          <a
            href={INVITATION_DATA.venue.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="navy-editorial-btn foil-glance w-full sm:w-auto rounded-full px-9 py-3.5 text-xs sm:text-sm font-medium"
          >
            <span
              className={
                isKm
                  ? "khmer-body"
                  : "font-[family-name:var(--font-cinzel)] tracking-[0.2em] uppercase"
              }
            >
              {isKm ? "បើកផែនទី Google Maps" : "Open in Google Maps"}
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
