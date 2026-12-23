"use client";

import { useEffect, useRef } from "react";
import { AudioLines, Music2 } from "lucide-react";

interface FloatingControlsProps {
  isOpen: boolean;
  musicPlaying: boolean;
  onToggleMusic: () => void;
}

export function FloatingControls({
  isOpen, musicPlaying, onToggleMusic,
}: FloatingControlsProps) {
  const barRef = useRef<HTMLDivElement>(null);
  const audioLabel = musicPlaying ? "បិទតន្ត្រី" : "បើកតន្ត្រី";

  useEffect(() => {
    if (!isOpen) return;
    let frame = 0;
    const paint = () => {
      frame = 0;
      const bar = barRef.current;
      if (!bar) return;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / max));
      bar.style.transform = `scaleX(${progress.toFixed(4)})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [isOpen]);

  return (
    <header className="invitation-controls">
      {isOpen && (
        <div
          ref={barRef}
          style={{ transform: "scaleX(0)" }}
          className="fixed inset-x-0 top-0 h-0.5 bg-[#e9c482] origin-left will-change-transform"
          aria-hidden="true"
        />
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
    </header>
  );
}
