"use client";

import { useEffect, useState } from "react";
import { MotionConfig, motion } from "motion/react";
import { INVITATION_DATA, type Language } from "@/lib/invitation-data";
import { khmerAudio } from "@/lib/khmer-ambient-audio";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { GoldenParticles } from "./GoldenParticles";
import {
  EditorialMonogram,
  KhmerCrestDivider,
  KhmerPaintedBottomCorners,
} from "./KhmerOrnaments";
import { InvitationCover } from "./InvitationCover";
import { FloatingControls } from "./FloatingControls";
import { HeroSection } from "./HeroSection";
import { FamiliesSection } from "./FamiliesSection";
import { CountdownAndCalendar } from "./CountdownAndCalendar";
import { ScheduleSection } from "./ScheduleSection";
import { VenueSection } from "./VenueSection";
import { RsvpSection } from "./RsvpSection";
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

  useEffect(() => {
    document.body.style.overflow = isOpen ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    return () => {
      khmerAudio.stop();
    };
  }, []);

  const handleOpenInvitation = async () => {
    setIsOpen(true);
    try {
      const started = await khmerAudio.start();
      if (started) setMusicPlaying(true);
    } catch {
      // Autoplay policy fallback
    }
  };

  const handleToggleMusic = async () => {
    if (musicPlaying) {
      khmerAudio.stop();
      setMusicPlaying(false);
    } else {
      const started = await khmerAudio.start();
      if (started) setMusicPlaying(true);
    }
  };

  const isKm = lang === "km";

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen cotton-paper-surface text-[#212739]">
        {/* Velvet inertial smooth scrolling (active once envelope opens) */}
        <SmoothScrollProvider enabled={isOpen} />
        <GoldenParticles density={20} />

        {/* Act I: 5-Beat 3D Royal Navy Linen Envelope & Satin Ribbon Unboxing */}
        <InvitationCover
          isOpen={isOpen}
          guestName={guestName}
          lang={lang}
          onLanguageChange={setLang}
          onOpen={handleOpenInvitation}
        />

        {/* Whisper-light Stationery Bookmark Controls */}
        {isOpen && (
          <FloatingControls
            lang={lang}
            onLanguageChange={setLang}
            musicPlaying={musicPlaying}
            onToggleMusic={handleToggleMusic}
            onOpenShare={() => setShareOpen(true)}
          />
        )}

        {/* Main Sunlit Editorial Stationery Suite */}
        <motion.main
          initial={false}
          animate={{ opacity: isOpen ? 1 : 0 }}
          transition={{ duration: 0.65, ease: [0.19, 1, 0.22, 1] }}
          className="relative z-20"
        >
          <HeroSection lang={lang} guestName={guestName} isOpen={isOpen} />
          <FamiliesSection lang={lang} />
          <CountdownAndCalendar lang={lang} />
          <ScheduleSection lang={lang} />
          <VenueSection lang={lang} />
          <RsvpSection lang={lang} defaultGuestName={guestName} />

          {/* Closing Royal Navy Linen Gratitude Signature Footer */}
          <footer className="relative navy-linen-surface text-[#FDFED2] px-6 pt-16 pb-20 text-center overflow-hidden border-t border-[#E2C278]/35">
            <div className="pointer-events-none absolute inset-x-0 bottom-0 max-w-[640px] mx-auto opacity-38">
              <KhmerPaintedBottomCorners />
            </div>

            <div className="relative z-10 mx-auto max-w-[580px] flex flex-col items-center">
              <EditorialMonogram tone="dark" size="sm" revealed={isOpen} />
              <p className="mt-6 khmer-display text-xl sm:text-2xl text-foil-on-navy">
                {isKm ? "សូមអរគុណទុកជាមុន" : "With Deepest Gratitude"}
              </p>
              <p className="mt-2 max-w-[440px] text-xs sm:text-sm text-[#FDFED2]/80 khmer-body leading-relaxed">
                {isKm
                  ? "វត្តមានរបស់លោកអ្នក គឺជាកិត្តិយសដ៏ខ្ពង់ខ្ពស់សម្រាប់គ្រួសារទាំងសងខាង។ សូមជួបប្រទះតែពុទ្ធពរទាំងបួនប្រការ គឺអាយុ វណ្ណៈ សុខៈ ពលៈ កុំបីឃ្លៀងឃ្លាតឡើយ។"
                  : "We deeply cherish your love, presence, and blessings as Sokponleu and Morokot begin this beautiful new chapter together in Siem Reap."}
              </p>

              <KhmerCrestDivider tone="dark" className="my-7" />

              <p className="font-[family-name:var(--font-cormorant)] text-xl sm:text-2xl text-[#FDFED2]">
                {INVITATION_DATA.couple.groom.fullEn} &amp;{" "}
                {INVITATION_DATA.couple.bride.fullEn}
              </p>
              <p className="font-[family-name:var(--font-cinzel)] text-[10px] tracking-[0.28em] uppercase text-[#C2B6D6] mt-1">
                10 January 2027 · Siem Reap, Cambodia
              </p>

              <button
                type="button"
                onClick={() => setShareOpen(true)}
                className="mt-7 rounded-full border border-[#FDFED2]/30 px-6 py-2 text-xs text-[#FDFED2]/85 hover:border-[#FDFED2] hover:text-[#FDFED2] transition-colors cursor-pointer khmer-body"
              >
                {isKm ? "បង្កើតតំណអញ្ជើញភ្ញៀវ" : "Create Personalized Guest Link"}
              </button>
            </div>
          </footer>
        </motion.main>

        <ShareLinkModal
          open={shareOpen}
          lang={lang}
          onClose={() => setShareOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
