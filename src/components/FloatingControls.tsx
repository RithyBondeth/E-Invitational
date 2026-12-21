"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Share2, Volume2, VolumeX } from "lucide-react";
import type { Language } from "@/lib/invitation-data";

interface FloatingControlsProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  musicPlaying: boolean;
  onToggleMusic: () => void;
  onOpenShare: () => void;
}

/**
 * Adaptive top-right stationery bookmark controls:
 * Automatically shifts between luminous cream-on-navy over the Royal Blue Hero
 * and crisp navy-on-cream once scrolling onto the cotton paper pages.
 */
export function FloatingControls({
  lang,
  onLanguageChange,
  musicPlaying,
  onToggleMusic,
  onOpenShare,
}: FloatingControlsProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  const [overDark, setOverDark] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      const heroEl = document.getElementById("hero");
      const heroBottom = heroEl ? heroEl.offsetHeight - 60 : 720;
      setOverDark(window.scrollY < heroBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const pillSurface = overDark
    ? "border-[#E2C278]/35 bg-[#171C2B]/80 text-[#FDFED2]"
    : "border-[#212739]/16 bg-[#FAF5E6]/90 text-[#212739]";

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] origin-left z-40 bg-gradient-to-r from-[#C2B6D6] via-[#E2C278] to-[#BDE0F4]"
        aria-hidden="true"
      />

      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
        className="fixed top-4 right-4 sm:top-5 sm:right-6 z-40 flex items-center gap-2"
      >
        <div
          role="group"
          aria-label="Language switch"
          className={`relative inline-flex items-center rounded-full border backdrop-blur-md p-0.5 shadow-sm transition-colors duration-300 ${pillSurface}`}
        >
          {(["km", "en"] as const).map((code) => {
            const active = lang === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => onLanguageChange(code)}
                className={`relative z-10 px-3 py-1 rounded-full text-xs transition-colors cursor-pointer ${
                  active
                    ? overDark
                      ? "text-[#212739] font-semibold"
                      : "text-[#FDFED2] font-medium"
                    : overDark
                      ? "text-[#FDFED2]/80 hover:text-white"
                      : "text-[#212739]/72 hover:text-[#212739]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="active-lang-bookmark"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className={`absolute inset-0 rounded-full -z-10 ${
                      overDark
                        ? "bg-gradient-to-r from-[#FDFED2] to-[#E2C278]"
                        : "bg-[#212739]"
                    }`}
                  />
                )}
                {code === "km" ? "ខ្មែរ" : "EN"}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onToggleMusic}
          aria-label={musicPlaying ? "Mute ambient chimes" : "Play Khmer ambient chimes"}
          className={`inline-flex items-center justify-center w-8 h-8 rounded-full border backdrop-blur-md transition-colors duration-300 shadow-sm cursor-pointer ${pillSurface}`}
        >
          {musicPlaying ? (
            <Volume2 className={`w-3.5 h-3.5 ${overDark ? "text-[#E2C278]" : "text-[#8C661C]"}`} />
          ) : (
            <VolumeX className="w-3.5 h-3.5 opacity-60" />
          )}
        </button>

        <button
          type="button"
          onClick={onOpenShare}
          aria-label="Create personalized guest invite link"
          className={`inline-flex items-center justify-center w-8 h-8 rounded-full border backdrop-blur-md transition-colors duration-300 shadow-sm cursor-pointer ${pillSurface}`}
        >
          <Share2 className="w-3.5 h-3.5 opacity-85" />
        </button>
      </motion.header>
    </>
  );
}
