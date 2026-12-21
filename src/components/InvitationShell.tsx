"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { MotionConfig, motion } from "motion/react";
import { INVITATION_DATA, type Language } from "@/lib/invitation-data";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { KhmerCrestDivider } from "./KhmerOrnaments";
import { Petals } from "./Petals";
import { ScrollReveal } from "./ScrollReveal";
import { InvitationCover } from "./InvitationCover";
import { FloatingControls } from "./FloatingControls";
import { FamiliesSection } from "./FamiliesSection";
import { GateScene } from "./GateScene";
import { ArtTextures } from "./MorningArt";
import { Words } from "./Words";
import { setAsleep, settleScenes } from "@/lib/scroll-scene";
import { whenIdle } from "@/lib/when-idle";

/** The gates, families, countdown, programme, map and closing words. */
const PARTS = 6;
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

  // Everything after the letter is built while the envelope is still sealed,
  // one part at a time, and joins the page once the letter has landed. Doing
  // it all at that moment would freeze the letter in mid-air.
  const [unsealing, setUnsealing] = useState(false);
  const [built, setBuilt] = useState(0);
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (unsealing && !isOpen) return;
    const step = (from: number, set: (count: number) => void) =>
      Array.from({ length: PARTS - from }, (_, i) => () => set(from + i + 1));
    // The gates are needed for the first scroll, the rest just after.
    if (isOpen) return whenIdle(step(1, (count) => { setBuilt((now) => Math.max(now, count)); setShown(count); }), 900);
    return whenIdle(step(0, setBuilt), 1000);
  }, [unsealing, isOpen]);
  const visible = isOpen ? Math.max(1, shown) : 0;

  const surface = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!visible) return;
    // Lay out a large scene as it joins. Left alone, it would do so, and
    // stutter, at the moment it is scrolled into view.
    const stage = surface.current?.children[visible - 2]?.querySelector<HTMLElement>(".stage");
    if (stage) stage.style.contentVisibility = "visible";
    settleScenes();
    if (!stage) return;
    const frame = requestAnimationFrame(() => { stage.style.contentVisibility = ""; });
    return () => {
      cancelAnimationFrame(frame);
      stage.style.contentVisibility = "";
    };
  }, [visible]);

  // Gold foil and drifting silk pause in the sections nobody is looking at.
  // The letter is held behind the gates, so that scene looks after itself.
  useEffect(() => {
    if (!isOpen) return;
    const watcher = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) setAsleep(target, !isIntersecting);
    }, { rootMargin: "15%" });
    for (const part of surface.current!.children) watcher.observe(part);
    return () => watcher.disconnect();
  }, [isOpen, built]);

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
  // Kept between renders, so a new part or the music button redraws no other.
  const parts = useMemo<ReactNode[]>(() => [
    <FamiliesSection key="families" lang={lang} />,
    <CountdownAndCalendar key="countdown" lang={lang} />,
    <ScheduleSection key="schedule" lang={lang} />,
    <VenueSection key="venue" lang={lang} />,
    <footer key="closing" className="relative night-footer text-[#FDFED2] px-6 pt-16 pb-[max(200px,30vw)] sm:pb-[260px] text-center overflow-clip border-t border-[#E2C278]/35">
      <div className="silk" aria-hidden="true" />
      <Petals />
      <motion.div
        aria-hidden="true"
        className="footer-lotus"
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
        viewport={{ once: true, amount: "some", margin: "0px 0px -80px" }}
        transition={{ duration: 2.4, ease: [0.3, 0.1, 0.2, 1] }}
      />

      <ScrollReveal className="relative z-10 mx-auto max-w-[580px] flex flex-col items-center">
        {/* The wrapper is watched, as the seal itself starts off screen. */}
        <motion.div initial="away" whileInView="home" viewport={{ once: true, amount: 0.6 }}>
          <motion.img
            src="/images/monogram-seal.webp"
            width={96}
            height={96}
            alt=""
            variants={{ away: { x: "-70vw", rotate: -540 }, home: { x: 0, rotate: 0 } }}
            transition={{ duration: 1.9, ease: [0.16, 0.8, 0.3, 1] }}
          />
        </motion.div>
        <p className="mt-6 khmer-display text-xl sm:text-2xl text-[#FDFED2]">
          <Words lang={lang} className="text-foil-on-navy" text={isKm ? "សូមអរគុណទុកជាមុន" : "With Deepest Gratitude"} />
        </p>
        <p className="mt-2 max-w-[440px] text-xs sm:text-sm text-[#fff6e4] khmer-body leading-relaxed">
          <Words lang={lang} text={isKm
            ? "វត្តមានរបស់លោកអ្នក គឺជាកិត្តិយសដ៏ខ្ពង់ខ្ពស់សម្រាប់គ្រួសារទាំងសងខាង។ សូមជួបប្រទះតែពុទ្ធពរទាំងបួនប្រការ គឺអាយុ វណ្ណៈ សុខៈ ពលៈ កុំបីឃ្លៀងឃ្លាតឡើយ។"
            : "We deeply cherish your love, presence, and blessings as Sokponleu and Morokot begin this beautiful new chapter together in Siem Reap."} />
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
    </footer>,
  ], [lang, isKm]);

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
          <ArtTextures />
          <div className="act-one">
            <InvitationCover
              isOpen={isOpen}
              guestName={guestName}
              lang={lang}
              onUnseal={() => {
                setUnsealing(true);
                if (!musicMuted.current) playMusic();
              }}
              onOpen={() => setIsOpen(true)}
            />
            {Math.max(built, visible) > 0 && <GateScene lang={lang} hidden={!visible} />}
          </div>
          <div className="cotton-paper-surface" ref={surface} hidden={!visible}>
            {parts.map((part, i) => i + 1 < Math.max(built, visible) && (
              <div key={i} hidden={i + 1 >= visible}>{part}</div>
            ))}
          </div>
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
