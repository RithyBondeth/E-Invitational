"use client";

import { motion, useScroll } from "motion/react";
import { AudioLines, Music2, Share2 } from "lucide-react";
import type { Language } from "@/lib/invitation-data";

interface FloatingControlsProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  musicPlaying: boolean;
  onToggleMusic: () => void;
  onOpenShare?: () => void;
}

export function FloatingControls({
  lang, onLanguageChange, musicPlaying, onToggleMusic, onOpenShare,
}: FloatingControlsProps) {
  const { scrollYProgress } = useScroll();
  const isKm = lang === "km";
  const audioLabel = musicPlaying
    ? isKm ? "បិទតន្ត្រី" : "Mute music"
    : isKm ? "បើកតន្ត្រី" : "Play music";

  return (
    <header className="invitation-controls">
      {onOpenShare && (
        <>
          <motion.div
            style={{ scaleX: scrollYProgress }}
            className="fixed inset-x-0 top-0 h-0.5 bg-[#e9c482] origin-left"
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={onOpenShare}
            aria-label={isKm ? "បង្កើតតំណអញ្ជើញភ្ញៀវ" : "Create personalized guest invite link"}
          >
            <Share2 size={17} />
          </button>
        </>
      )}
      <button
        type="button"
        onClick={onToggleMusic}
        aria-label={audioLabel}
        title={audioLabel}
        aria-pressed={musicPlaying}
      >
        {musicPlaying ? <AudioLines size={19} /> : <Music2 size={18} />}
      </button>
      <div role="group" aria-label={isKm ? "ភាសា" : "Language"}>
        {(["km", "en"] as const).map((code) => (
          <button
            key={code}
            type="button"
            lang={code}
            onClick={() => onLanguageChange(code)}
            aria-pressed={lang === code}
          >
            {code === "km" ? "ខ្មែរ" : "EN"}
          </button>
        ))}
      </div>
    </header>
  );
}
