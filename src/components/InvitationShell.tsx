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

/** The gates, families, countdown, programme, dress code, map, guest blessing and closing words. */
const PARTS = 8;
/** Skip the 13-second piano intro so music enters right on the Khmer melody when opening the letter. */
const INTRO_SKIP_SECONDS = 13;
const TARGET_VOLUME = 0.35;

import { CountdownAndCalendar } from "./CountdownAndCalendar";
import { ScheduleSection } from "./ScheduleSection";
import { DressCodeSection } from "./DressCodeSection";
import { VenueSection } from "./VenueSection";
import { BlessingSection } from "./BlessingSection";
import { ShareLinkModal } from "./ShareLinkModal";

interface InvitationShellProps {
  guestName?: string;
}

export function InvitationShell({
  guestName,
}: InvitationShellProps) {
  const [isOpen, setIsOpen] = useState(false);
  const lang: Language = "km";
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const music = useRef<HTMLAudioElement>(null);
  const musicMuted = useRef(false);
  const pendingFadeIn = useRef(false);
  const fadeTimer = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    return () => {
      if (fadeTimer.current !== null) window.clearInterval(fadeTimer.current);
    };
  }, []);

  // Pre-build sections during quiet frames while the envelope is still sealed,
  // then reveal them cleanly once the letter lands so scrolling never stutters.
  const [unsealing, setUnsealing] = useState(false);
  const [built, setBuilt] = useState(0);
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (unsealing && !isOpen) return;
    if (isOpen) {
      return whenIdle([() => {
        setBuilt(PARTS);
        setShown(PARTS);
      }], 80);
    }
    const step = Array.from({ length: PARTS }, (_, i) => () => setBuilt((now) => Math.max(now, i + 1)));
    return whenIdle(step, 500);
  }, [unsealing, isOpen]);
  const visible = isOpen ? Math.max(1, shown) : 0;

  const surface = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!visible) return;
    settleScenes();
  }, [visible]);

  // Gold foil and drifting silk pause in the sections nobody is looking at.
  // The letter is held behind the gates, so that scene looks after itself.
  useEffect(() => {
    if (!isOpen || !surface.current) return;
    const watcher = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) setAsleep(target, !isIntersecting);
    }, { rootMargin: "20%" });
    for (const part of surface.current.children) watcher.observe(part);
    return () => watcher.disconnect();
  }, [isOpen, visible]);

  const fadeInMusic = (audio: HTMLAudioElement) => {
    if (fadeTimer.current !== null) window.clearInterval(fadeTimer.current);
    let vol = 0.04;
    audio.volume = vol;
    fadeTimer.current = window.setInterval(() => {
      if (audio.paused) {
        if (fadeTimer.current !== null) window.clearInterval(fadeTimer.current);
        fadeTimer.current = null;
        return;
      }
      vol = Math.min(TARGET_VOLUME, vol + 0.035);
      audio.volume = vol;
      if (vol >= TARGET_VOLUME && fadeTimer.current !== null) {
        window.clearInterval(fadeTimer.current);
        fadeTimer.current = null;
      }
    }, 40);
  };

  const ensureIntroSkipped = (audio: HTMLAudioElement): boolean => {
    if (audio.currentTime >= INTRO_SKIP_SECONDS - 0.25) return true;
    if (audio.readyState < 1) return false;
    try {
      audio.currentTime = INTRO_SKIP_SECONDS;
      return audio.currentTime >= INTRO_SKIP_SECONDS - 0.25;
    } catch {
      // Seek will retry on loadedmetadata / canplay / playing
      return false;
    }
  };

  const syncStartAndFade = (audio: HTMLAudioElement) => {
    const skipped = ensureIntroSkipped(audio);
    if (skipped && pendingFadeIn.current && !audio.paused) {
      pendingFadeIn.current = false;
      fadeInMusic(audio);
    }
  };

  const playMusic = () => {
    const audio = music.current;
    if (!audio || !audio.paused) return;
    if (ensureIntroSkipped(audio)) {
      pendingFadeIn.current = false;
      fadeInMusic(audio);
    } else {
      pendingFadeIn.current = true;
      audio.volume = 0.001;
    }
    void audio.play().catch(() => {
      pendingFadeIn.current = false;
      setMusicPlaying(!audio.paused);
    });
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
    <DressCodeSection key="dress-code" lang={lang} />,
    <VenueSection key="venue" lang={lang} />,
    <BlessingSection key="blessing" lang={lang} guestName={guestName} />,
    <footer key="closing" className="relative night-footer text-[#FDFED2] px-6 pt-16 pb-[max(200px,30vw)] sm:pb-[260px] text-center overflow-clip border-t border-[#E2C278]/35">
      <div className="silk" aria-hidden="true" />
      <Petals />
      <motion.div
        aria-hidden="true"
        className="footer-lotus"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some", margin: "0px 0px -60px" }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      />

      <ScrollReveal className="relative z-10 mx-auto max-w-[580px] flex flex-col items-center">
        {/* The wrapper is watched, as the seal itself starts off screen. */}
        <motion.div
          className="relative"
          initial="away"
          whileInView="home"
          viewport={{ once: true, amount: 0.45 }}
        >
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-5 rounded-full bg-[radial-gradient(circle,#f3d68a55_0%,transparent_70%)]"
            variants={{ away: { opacity: 0, scale: 0.4 }, home: { opacity: 1, scale: 1 } }}
            transition={{ duration: 1.0, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.img
            src="/images/monogram-seal.webp"
            width={96}
            height={96}
            alt=""
            className="relative z-10"
            variants={{ away: { x: "-70vw", rotate: -540 }, home: { x: 0, rotate: 0 } }}
            transition={{ duration: 1.9, ease: [0.16, 0.8, 0.3, 1] }}
          />
        </motion.div>
        <p className="mt-6 khmer-display text-xl sm:text-2xl text-[#FDFED2]">
          <Words lang={lang} className="text-foil-on-navy" text={isKm ? "សូមអរគុណទុកជាមុន" : "With Deepest Gratitude"} />
        </p>
        <p className="mt-2 max-w-[440px] text-xs sm:text-sm text-[#fff6e4] khmer-body leading-relaxed">
          <Words lang={lang} text={isKm
            ? "វត្តមានដ៏ឧត្តុង្គឧត្តមរបស់លោកអ្នក គឺជាកិត្តិយសដ៏ខ្ពង់ខ្ពស់សម្រាប់គ្រួសារទាំងសងខាង។ យើងខ្ញុំសូមទន្ទឹងរង់ចាំទទួលស្វាគមន៍លោកអ្នកដោយក្តីគោរព និងសោមនស្សរីករាយបំផុត។"
            : "Your cherished presence is the greatest honor for both of our families. We eagerly look forward to welcoming you with joyful hearts in Siem Reap."} />
        </p>

        <KhmerCrestDivider tone="dark" className="my-7" />

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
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
        </motion.div>
      </ScrollReveal>
    </footer>,
  ], [lang, isKm, guestName]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="invitation" lang={lang}>
        <audio
          ref={music}
          src="/audio/engagement-theme.mp3"
          preload="auto"
          onLoadedMetadata={(e) => syncStartAndFade(e.currentTarget)}
          onCanPlay={(e) => syncStartAndFade(e.currentTarget)}
          onPlaying={(e) => syncStartAndFade(e.currentTarget)}
          onEnded={(e) => {
            const audio = e.currentTarget;
            audio.currentTime = INTRO_SKIP_SECONDS;
            pendingFadeIn.current = false;
            audio.volume = TARGET_VOLUME;
            void audio.play().catch(() => setMusicPlaying(false));
          }}
          onPlay={() => setMusicPlaying(true)}
          onPause={() => setMusicPlaying(false)}
          onError={() => setMusicPlaying(false)}
        />
        <SmoothScrollProvider enabled={isOpen} />
        <FloatingControls
          isOpen={isOpen}
          musicPlaying={musicPlaying}
          onToggleMusic={handleToggleMusic}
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
