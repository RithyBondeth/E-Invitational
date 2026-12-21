"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig } from "motion/react";
import { INVITATION_DATA, type Language } from "@/lib/invitation-data";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { KhmerCrestDivider } from "./KhmerOrnaments";
import { ScrollReveal } from "./ScrollReveal";
import { InvitationCover } from "./InvitationCover";
import { FloatingControls } from "./FloatingControls";
import { FamiliesSection } from "./FamiliesSection";
import { CountdownAndCalendar } from "./CountdownAndCalendar";
import { ScheduleSection } from "./ScheduleSection";
import { VenueSection } from "./VenueSection";
import { ShareLinkModal } from "./ShareLinkModal";

interface InvitationShellProps {
  guestName?: string;
  initialLang?: Language;
}

export function InvitationShell({
  guestName,
  initialLang = "km",
}: InvitationShellProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [lang, setLang] = useState<Language>(initialLang);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const music = useRef<HTMLAudioElement>(null);
  const musicMuted = useRef(false);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const playMusic = () => {
    const audio = music.current;
    if (!audio || !audio.paused) return;
    audio.volume = 0.35;
    void audio.play().catch(() => setMusicPlaying(!audio.paused));
  };

  const handleToggleMusic = () => {
    const audio = music.current;
    if (!audio) return;
    musicMuted.current = !audio.paused;
    if (audio.paused) playMusic();
    else audio.pause();
  };

  const isKm = lang === "km";

  return (
    <MotionConfig reducedMotion="user">
      <div className="invitation" lang={lang}>
        <audio
          ref={music}
          src="/audio/engagement.mp3"
          preload="metadata"
          loop
          onPlay={() => setMusicPlaying(true)}
          onPause={() => setMusicPlaying(false)}
          onError={() => setMusicPlaying(false)}
        />
        <SmoothScrollProvider enabled={isOpen} />
        <FloatingControls
          lang={lang}
          onLanguageChange={setLang}
          musicPlaying={musicPlaying}
          onToggleMusic={handleToggleMusic}
          onOpenShare={isOpen ? () => setShareOpen(true) : undefined}
        />
        <main>
          <InvitationCover
            isOpen={isOpen}
            guestName={guestName}
            lang={lang}
            onUnseal={() => {
              if (!musicMuted.current) playMusic();
            }}
            onOpen={() => setIsOpen(true)}
          />
          {isOpen && (
            <div className="cotton-paper-surface">
              <FamiliesSection lang={lang} />
              <CountdownAndCalendar lang={lang} />
              <ScheduleSection lang={lang} />
              <VenueSection lang={lang} />

              <footer className="relative night-footer text-[#FDFED2] px-6 pt-16 pb-20 text-center overflow-hidden border-t border-[#E2C278]/35">
                <div className="silk" aria-hidden="true" />

                <ScrollReveal className="relative z-10 mx-auto max-w-[580px] flex flex-col items-center">
                  <img src="/images/monogram-seal.webp" width={84} height={84} alt="" />
                  <p className="mt-6 khmer-display text-xl sm:text-2xl text-foil-on-navy">
                    {isKm ? "សូមអរគុណទុកជាមុន" : "With Deepest Gratitude"}
                  </p>
                  <p className="mt-2 max-w-[440px] text-xs sm:text-sm text-[#fff6e4] khmer-body leading-relaxed">
                    {isKm
                      ? "វត្តមានរបស់លោកអ្នក គឺជាកិត្តិយសដ៏ខ្ពង់ខ្ពស់សម្រាប់គ្រួសារទាំងសងខាង។ សូមជួបប្រទះតែពុទ្ធពរទាំងបួនប្រការ គឺអាយុ វណ្ណៈ សុខៈ ពលៈ កុំបីឃ្លៀងឃ្លាតឡើយ។"
                      : "We deeply cherish your love, presence, and blessings as Sokponleu and Morokot begin this beautiful new chapter together in Siem Reap."}
                  </p>

                  <KhmerCrestDivider tone="dark" className="my-7" />

                  <p className="font-serif text-xl sm:text-2xl text-[#FDFED2]">
                    {INVITATION_DATA.couple.groom.fullEn} &amp;{" "}
                    {INVITATION_DATA.couple.bride.fullEn}
                  </p>
                  <p className="font-ceremonial text-[10px] tracking-[0.28em] uppercase text-[#C2B6D6] mt-1">
                    10 January 2027 · Siem Reap, Cambodia
                  </p>

                  <button
                    type="button"
                    onClick={() => setShareOpen(true)}
                    className="mt-7 rounded-full border border-[#e2c278]/70 bg-[#071530]/75 px-6 py-2 text-sm text-[#fff6e4] hover:border-[#FDFED2] hover:text-[#FDFED2] transition-colors cursor-pointer khmer-body"
                  >
                    {isKm ? "បង្កើតតំណអញ្ជើញភ្ញៀវ" : "Create Personalized Guest Link"}
                  </button>
                </ScrollReveal>
              </footer>
            </div>
          )}
        </main>

        <ShareLinkModal
          open={shareOpen}
          lang={lang}
          onClose={() => setShareOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
