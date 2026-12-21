"use client";

import { useState, type MouseEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "motion/react";
import { INVITATION_DATA, type Language } from "@/lib/invitation-data";

interface InvitationCoverProps {
  isOpen: boolean;
  guestName?: string;
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onOpen: () => void;
}

const EASE_HINGE = [0.25, 0.9, 0.3, 1] as const;
const EASE_PULL = [0.19, 1, 0.22, 1] as const;

type EnvelopePhase =
  | "sealed"
  | "seal-lifted"
  | "flap-open"
  | "card-pulling"
  | "card-presenting";

/**
 * Act I — True Physical Two-Sided 3D Royal Navy Bookcloth Envelope Unboxing.
 * All layers share one unified 3D stacking context so the card is genuinely occluded
 * inside the V-pocket as it pulls out, then elevates forward cleanly as the envelope drops away.
 */
export function InvitationCover({
  isOpen,
  guestName,
  lang,
  onLanguageChange,
  onOpen,
}: InvitationCoverProps) {
  const [phase, setPhase] = useState<EnvelopePhase>("sealed");
  const isKm = lang === "km";
  const displayGuest =
    guestName?.trim() || (isKm ? "ភ្ញៀវកិត្តិយស" : "Honored Guest");

  const rawRotX = useMotionValue(0);
  const rawRotY = useMotionValue(0);
  const lightX = useMotionValue(42);
  const lightY = useMotionValue(32);

  const rotateX = useSpring(rawRotX, { stiffness: 140, damping: 22 });
  const rotateY = useSpring(rawRotY, { stiffness: 140, damping: 22 });
  const studioSheen = useMotionTemplate`radial-gradient(circle 250px at ${lightX}% ${lightY}%, rgba(253, 254, 210, 0.14), transparent 72%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (phase !== "sealed") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawRotY.set((px - 0.5) * 9);
    rawRotX.set((0.5 - py) * 7);
    lightX.set(px * 100);
    lightY.set(py * 100);
  };

  const handleMouseLeave = () => {
    rawRotX.set(0);
    rawRotY.set(0);
    lightX.set(42);
    lightY.set(32);
  };

  const handleUnseal = () => {
    if (phase !== "sealed" || isOpen) return;
    rawRotX.set(0);
    rawRotY.set(0);

    // Beat 1: Wax seal lifts cleanly off the flap (0ms)
    setPhase("seal-lifted");

    // Beat 2: Flap passes 90° -> move flap cleanly behind card pocket (500ms)
    window.setTimeout(() => {
      setPhase("flap-open");
    }, 500);

    // Beat 3: Royal Midnight Blue silk card physically slides up out of the V-pocket (620ms)
    window.setTimeout(() => {
      setPhase("card-pulling");
    }, 620);

    // Beat 4: Card clears lip -> glides to center & expands while empty envelope sinks away (1280ms)
    window.setTimeout(() => {
      setPhase("card-presenting");
    }, 1280);

    // Beat 5: Seamless handoff into Section 1 (Royal Midnight Blue Hero) (1920ms)
    window.setTimeout(() => {
      onOpen();
    }, 1920);
  };

  const sealBroken = phase !== "sealed";
  const flapBehindCard =
    phase === "flap-open" ||
    phase === "card-pulling" ||
    phase === "card-presenting";
  const cardPulling = phase === "card-pulling";
  const cardPresenting = phase === "card-presenting";

  const envelopeExitAnim = cardPresenting
    ? { y: 155, opacity: 0 }
    : cardPulling
      ? { y: 34, opacity: 1 }
      : { y: 0, opacity: 1 };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="physical-envelope-cover"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden cotton-paper-surface px-4 py-8"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.65, ease: EASE_PULL },
          }}
        >
          {/* Soft ambient vignette focusing studio warmth onto the physical linen envelope */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 75% 70% at 50% 48%, rgba(255,253,245,0.22) 0%, rgba(33,39,57,0.08) 100%)",
            }}
          />

          {/* Top-right language switcher */}
          <motion.div
            animate={{ opacity: sealBroken ? 0 : 1 }}
            transition={{ duration: 0.3 }}
            className="fixed top-5 right-5 z-50"
          >
            <div className="inline-flex items-center rounded-full border border-[#212739]/18 bg-[#FAF5E6]/90 backdrop-blur-md p-0.5 text-xs shadow-sm">
              {(["km", "en"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onLanguageChange(code)}
                  className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                    lang === code
                      ? "bg-[#212739] text-[#FDFED2] font-medium"
                      : "text-[#212739]/70 hover:text-[#212739]"
                  }`}
                >
                  {code === "km" ? "ខ្មែរ" : "EN"}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Editorial Top Caption */}
          <motion.div
            animate={{
              opacity: sealBroken ? 0 : 1,
              y: sealBroken ? -18 : 0,
            }}
            transition={{ duration: 0.55, ease: EASE_PULL }}
            className="relative z-10 text-center mb-7 sm:mb-9"
          >
            <p className="khmer-display text-lg sm:text-xl text-foil-on-cream">
              {INVITATION_DATA.ceremonyTitle.km}
            </p>
            <p className="font-[family-name:var(--font-cinzel)] text-[10px] sm:text-[11px] tracking-[0.34em] uppercase text-[#212739]/72 -mt-1">
              {INVITATION_DATA.ceremonyTitle.en}
            </p>
          </motion.div>

          {/* PHYSICAL 3D ROYAL NAVY BOOKCLOTH ENVELOPE — UNIFIED STACKING CONTEXT */}
          <div
            className="envelope-stage relative z-20 w-full max-w-[440px]"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <motion.div
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              onClick={phase === "sealed" ? handleUnseal : undefined}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: EASE_PULL }}
              className={`relative w-full aspect-[43/30] will-change-transform ${
                phase === "sealed" ? "cursor-pointer" : ""
              }`}
            >
              {/* 0. Realistic multi-layer desk contact shadow beneath envelope */}
              <motion.div
                aria-hidden="true"
                animate={envelopeExitAnim}
                transition={{ duration: 0.85, ease: EASE_PULL }}
                className="pointer-events-none absolute -inset-x-2 -bottom-4 top-6 z-0 rounded-[12px] blur-2xl opacity-55"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 60%, rgba(20,25,40,0.62) 0%, transparent 72%)",
                }}
              />

              {/* 1. ENVELOPE INNER BACK WALL (z-1) — Pastel Watercolor & Gold Khmer Silk Lining */}
              <motion.div
                animate={envelopeExitAnim}
                transition={{ duration: 0.85, ease: EASE_PULL }}
                className="absolute inset-0 z-[1] rounded-[5px] overflow-hidden border border-[#171C2B]/40"
                style={{
                  backgroundImage:
                    'url("/images/watercolor-pastel-wash.png"), url("/images/texture-cotton-paper.png")',
                  backgroundSize: "cover, 280px 280px",
                  backgroundColor: "#FAF5E6",
                }}
              >
                <div className="absolute inset-x-0 top-0 opacity-75">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/khmer-arch-gold.png"
                    alt=""
                    width={756}
                    height={483}
                    className="w-full h-auto"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 shadow-[inset_0_16px_28px_rgba(20,25,40,0.28)]"
                />
              </motion.div>

              {/* 2. TWO-SIDED 3D HINGED TRIANGULAR FLAP (z-30 closed -> z-5 open behind card!) */}
              <motion.div
                className="absolute inset-x-0 top-0 h-[59%] origin-top will-change-transform"
                style={{
                  zIndex: flapBehindCard ? 5 : 30,
                  transformStyle: "preserve-3d",
                }}
                initial={{ rotateX: 0, y: 0, opacity: 1 }}
                animate={{
                  rotateX: sealBroken ? 178 : 0,
                  y: envelopeExitAnim.y,
                  opacity: envelopeExitAnim.opacity,
                }}
                transition={{
                  rotateX: {
                    duration: 0.88,
                    delay: sealBroken ? 0.12 : 0,
                    ease: EASE_HINGE,
                  },
                  y: { duration: 0.85, ease: EASE_PULL },
                  opacity: { duration: 0.75, ease: EASE_PULL },
                }}
              >
                {/* FRONT FACE (0°): Woven Royal Midnight Blue Bookcloth */}
                <div
                  className="absolute inset-0"
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                  }}
                >
                  <div className="w-full h-full envelope-navy-cloth relative">
                    <svg
                      viewBox="0 0 440 185"
                      preserveAspectRatio="none"
                      className="absolute inset-0 w-full h-full"
                      aria-hidden="true"
                    >
                      <polyline
                        points="3,2 220,181 437,2"
                        fill="none"
                        stroke="rgba(226, 194, 120, 0.55)"
                        strokeWidth="1.35"
                      />
                      <polyline
                        points="18,2 220,166 422,2"
                        fill="none"
                        stroke="rgba(253, 254, 210, 0.18)"
                        strokeWidth="0.75"
                      />
                    </svg>
                  </div>
                </div>

                {/* BACK FACE (180°): Luminous Pastel Silk & Hand-Painted Gold Khmer Inner Liner */}
                <div
                  className="absolute inset-0"
                  style={{
                    transform: "rotateX(180deg)",
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                  }}
                >
                  <div
                    className="w-full h-full relative overflow-hidden"
                    style={{
                      backgroundColor: "#FAF5E6",
                      backgroundImage:
                        'url("/images/watercolor-pastel-wash.png"), url("/images/texture-cotton-paper.png")',
                      backgroundSize: "cover, 280px 280px",
                    }}
                  >
                    <svg
                      viewBox="0 0 440 185"
                      preserveAspectRatio="none"
                      className="absolute inset-0 w-full h-full"
                      aria-hidden="true"
                    >
                      <polyline
                        points="0,0 220,185 440,0"
                        fill="none"
                        stroke="#212739"
                        strokeWidth="12"
                      />
                      <polyline
                        points="10,2 220,174 430,2"
                        fill="none"
                        stroke="rgba(184, 142, 55, 0.65)"
                        strokeWidth="1.2"
                      />
                    </svg>
                    <div className="absolute inset-x-0 top-3 flex justify-center opacity-90">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/images/khmer-crest-gold.png"
                        alt=""
                        width={129}
                        height={155}
                        className="w-11 h-auto"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* 3. ROYAL MIDNIGHT BLUE SILK INVITATION CARD (z-12 tucked inside pocket -> z-45 forward!) */}
              <motion.div
                style={{ zIndex: cardPresenting ? 45 : 12 }}
                initial={{ y: "8%", scale: 0.92, opacity: 1 }}
                animate={
                  cardPresenting
                    ? { y: "-6%", scale: 1.24, opacity: 1 }
                    : cardPulling
                      ? { y: "-78%", scale: 0.98, opacity: 1 }
                      : flapBehindCard
                        ? { y: "-6%", scale: 0.94, opacity: 1 }
                        : { y: "8%", scale: 0.92, opacity: 1 }
                }
                transition={{
                  duration: cardPresenting ? 0.78 : 0.72,
                  ease: EASE_PULL,
                }}
                className="absolute inset-x-4 top-3 bottom-3 rounded-[4px] navy-linen-surface border border-[#E2C278]/58 shadow-[0_28px_60px_-14px_rgba(10,14,26,0.75)] flex flex-col items-center justify-center px-5 py-6 text-center overflow-hidden pointer-events-none"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-2 border border-[#FDFED2]/18 pointer-events-none"
                />
                <div className="absolute inset-x-0 top-0 opacity-95">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/khmer-arch-gold.png"
                    alt=""
                    width={756}
                    height={483}
                    className="w-full h-auto"
                  />
                </div>
                <div className="relative z-10 mt-10 space-y-1">
                  <p className="khmer-display text-sm sm:text-base text-foil-on-navy">
                    {INVITATION_DATA.couple.groom.fullKm}
                  </p>
                  <p className="font-[family-name:var(--font-cormorant)] italic text-base text-[#E2C278]">
                    &amp;
                  </p>
                  <p className="khmer-display text-sm sm:text-base text-foil-on-navy">
                    {INVITATION_DATA.couple.bride.fullKm}
                  </p>
                  <p className="pt-1 font-[family-name:var(--font-cinzel)] text-[9px] tracking-[0.26em] uppercase text-[#BDE0F4]/90">
                    10 · January · 2027 · Siem Reap
                  </p>
                </div>
              </motion.div>

              {/* 4. FRONT OPAQUE WOVEN ROYAL NAVY GUSSETS & V-POCKET (z-18 / z-20 — genuinely covers card while inside!) */}
              <motion.div
                aria-hidden="true"
                animate={envelopeExitAnim}
                transition={{ duration: 0.85, ease: EASE_PULL }}
                className="absolute inset-0 z-[18] rounded-[5px] pointer-events-none envelope-navy-cloth"
                style={{ clipPath: "polygon(0 0, 50% 54%, 0 100%)" }}
              />
              <motion.div
                aria-hidden="true"
                animate={envelopeExitAnim}
                transition={{ duration: 0.85, ease: EASE_PULL }}
                className="absolute inset-0 z-[18] rounded-[5px] pointer-events-none envelope-navy-cloth"
                style={{ clipPath: "polygon(100% 0, 50% 54%, 100% 100%)" }}
              />

              <motion.div
                animate={envelopeExitAnim}
                transition={{ duration: 0.85, ease: EASE_PULL }}
                className="absolute inset-0 z-[20] rounded-[5px] overflow-hidden pointer-events-none"
                style={{
                  clipPath: "polygon(0 28%, 50% 57%, 100% 28%, 100% 100%, 0 100%)",
                }}
              >
                <div className="w-full h-full envelope-navy-cloth relative">
                  <svg
                    viewBox="0 0 440 310"
                    preserveAspectRatio="none"
                    className="absolute inset-0 w-full h-full"
                    aria-hidden="true"
                  >
                    <polyline
                      points="0,87 220,177 440,87"
                      fill="none"
                      stroke="rgba(226, 194, 120, 0.45)"
                      strokeWidth="1.2"
                    />
                  </svg>
                  <div className="absolute inset-x-3.5 bottom-3.5 top-[60%] border-x border-b border-[#E2C278]/24 rounded-b-[2px]" />
                </div>
              </motion.div>

              {/* Cast shadow thrown by closed flap onto lower pocket */}
              <motion.div
                aria-hidden="true"
                animate={{ opacity: sealBroken ? 0 : 0.55 }}
                transition={{ duration: 0.4 }}
                className="pointer-events-none absolute inset-x-0 top-1 h-[62%] z-[22]"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                  background:
                    "linear-gradient(180deg, transparent 58%, rgba(8, 11, 20, 0.72) 100%)",
                  filter: "blur(5px)",
                }}
              />

              {/* Studio Lighting Sheen across Front Pocket */}
              <motion.div
                aria-hidden="true"
                style={{ background: studioSheen }}
                animate={envelopeExitAnim}
                transition={{ duration: 0.85, ease: EASE_PULL }}
                className="absolute inset-0 z-[23] rounded-[5px] pointer-events-none"
              />

              {/* Personalized Guest Name on Front Pocket */}
              <motion.div
                animate={{
                  opacity: cardPulling || cardPresenting ? 0 : 1,
                  y: envelopeExitAnim.y,
                }}
                transition={{ duration: 0.45, ease: EASE_PULL }}
                className="absolute inset-x-6 bottom-5 sm:bottom-6 z-[25] text-center pointer-events-none"
              >
                <p
                  className={`text-[10px] sm:text-[11px] text-[#E2C278]/92 ${
                    isKm
                      ? "khmer-body"
                      : "font-[family-name:var(--font-cinzel)] tracking-[0.26em] uppercase"
                  }`}
                >
                  {isKm ? "សូមគោរពអញ្ជើញ" : "Cordially Addressed To"}
                </p>
                <p className="mt-0.5 text-base sm:text-lg font-medium text-[#FDFED2] khmer-body truncate">
                  {displayGuest}
                </p>
              </motion.div>

              {/* 5. PHOTOREALISTIC 3D HAND-POURED ANTIQUE-GOLD WAX SEAL (`wax-seal-gold.png`)
                     Elevated +32px on the Z-axis so 3D tilt never obscures pointer hit-testing */}
              <div
                className="absolute left-1/2 top-[57%] -translate-x-1/2 -translate-y-1/2 z-[40]"
                style={{ transform: "translateZ(32px)" }}
              >
                <motion.div
                  animate={
                    sealBroken
                      ? { scale: [1, 0.94, 1.05], y: [0, 1, -12], opacity: [1, 1, 0] }
                      : { scale: 1, y: 0, opacity: 1 }
                  }
                  transition={{ duration: 0.36, ease: EASE_PULL }}
                  className="relative flex items-center justify-center"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-1 rounded-full border border-[#E2C278]/65 animate-wax-ripple"
                  />
                  <motion.button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleUnseal();
                    }}
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.94 }}
                    aria-label={
                      isKm ? "ចុចបើកធៀបអញ្ជើញ" : "Tap wax seal to open invitation"
                    }
                    className="relative w-[96px] h-[96px] sm:w-[106px] sm:h-[106px] flex items-center justify-center cursor-pointer drop-shadow-[0_12px_18px_rgba(8,11,22,0.72)]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/wax-seal-gold.png"
                      alt=""
                      width={440}
                      height={440}
                      className="w-full h-full object-contain select-none pointer-events-none"
                    />
                    <span className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span
                        className="font-[family-name:var(--font-cormorant)] text-[22px] sm:text-[25px] font-semibold tracking-wider leading-none text-[#53390D]"
                        style={{
                          textShadow:
                            "0 1px 0 rgba(255, 246, 206, 0.65), 0 -1px 1px rgba(45, 30, 5, 0.55)",
                        }}
                      >
                        S&amp;M
                      </span>
                      <span
                        className="mt-0.5 font-[family-name:var(--font-cinzel)] text-[7px] tracking-[0.24em] uppercase text-[#5C4010]"
                        style={{
                          textShadow: "0 1px 0 rgba(255, 246, 206, 0.55)",
                        }}
                      >
                        OPEN
                      </span>
                    </span>
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Refined Open Button below Envelope */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{
              opacity: sealBroken ? 0 : 1,
              y: sealBroken ? 18 : 0,
            }}
            transition={{ duration: 0.5, ease: EASE_PULL }}
            className="relative z-10 mt-9 sm:mt-11 flex flex-col items-center gap-3 text-center"
          >
            <button
              type="button"
              onClick={handleUnseal}
              className="navy-editorial-btn foil-glance rounded-full px-9 py-3 text-xs sm:text-sm font-medium cursor-pointer"
            >
              <span
                className={
                  isKm
                    ? "khmer-body font-medium"
                    : "font-[family-name:var(--font-cinzel)] tracking-[0.22em] uppercase"
                }
              >
                {isKm ? "បើកធៀបអញ្ជើញ" : "Open Invitation"}
              </span>
            </button>

            <p className="text-xs text-[#212739]/62 khmer-body">
              {isKm
                ? "ថ្ងៃអាទិត្យ ទី១០ ខែមករា ឆ្នាំ២០២៧ · ខេត្តសៀមរាប"
                : "Sunday, 10 January 2027 · Siem Reap, Cambodia"}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
