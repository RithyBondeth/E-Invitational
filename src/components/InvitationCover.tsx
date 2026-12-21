"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { MailOpen } from "lucide-react";
import { INVITATION_DATA, type Language } from "@/lib/invitation-data";
import { HeroSection } from "./HeroSection";
import "./invitation.css";

interface InvitationCoverProps {
  isOpen: boolean;
  guestName?: string;
  lang: Language;
  onUnseal: () => void;
  onOpen: () => void;
}

function Lotus() {
  return (
    <svg className="lotus" viewBox="0 0 240 44" fill="none" stroke="currentColor" aria-hidden="true">
      <defs>
        <linearGradient id="stem" gradientUnits="userSpaceOnUse" x1="-116" x2="-37">
          <stop stopColor="currentColor" stopOpacity="0" />
          <stop offset="1" stopColor="currentColor" />
        </linearGradient>
        <g id="petals" strokeLinejoin="round">
          <path d="M0 25Q10 12 0 1Q-10 12 0 25Z" fill="currentColor" fillOpacity=".18" />
          <path d="M-6 13Q-10 10 -17 8Q-15 25 -1 30Q-3 21 -12 14M-16 17Q-22 14 -29 15Q-22 32 -4 33Q-20 36 -25 31" />
          <path d="M-26 20Q-32 20 -37 18Q-31 29 -20 28M-8 37Q0 38 0 42" />
          <path d="M-116 26H-37" stroke="url(#stem)" />
          <path d="M-66 26l5 -2 5 2 -5 2ZM-44 26l2 -2 2 2 -2 2Z" fill="currentColor" />
          <circle cx="-23" cy="9" r="1.2" fill="currentColor" stroke="none" />
        </g>
      </defs>
      <use href="#petals" x="120" />
      <use href="#petals" transform="translate(120 0) scale(-1 1)" />
    </svg>
  );
}

export function InvitationCover({
  isOpen, guestName, lang, onUnseal, onOpen,
}: InvitationCoverProps) {
  const [opening, setOpening] = useState(false);
  const envelope = useRef<HTMLButtonElement>(null);
  const letter = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  // On short screens let the reader reach the foot of the invitation first.
  const { scrollYProgress } = useScroll({
    target: scene,
    offset: ["end end", "end start"],
  });
  const transform = useTransform(scrollYProgress, [0, 1], [
    "perspective(1400px) translateY(0svh) rotateX(0deg) scale(1)",
    "perspective(1400px) translateY(52svh) rotateX(-11deg) scale(.72)",
  ]);
  const opacity = useTransform(scrollYProgress, [0, 0.18, 0.94], [1, 1, 0.18]);
  const backdrop = useTransform(scrollYProgress, [0, 1], ["0%", "68%"]);
  const isKm = lang === "km";
  const { couple, eventDate, ceremonyTitle } = INVITATION_DATA;
  const openLabel = isKm ? "បើកធៀបអញ្ជើញ" : "Open Invitation";

  const unseal = () => {
    if (opening || isOpen || !envelope.current || !letter.current) return;
    onUnseal();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onOpen();
      return;
    }

    // Use the finished sheet's dimensions, including the guest's name.
    // Leave a narrow rim of liner visible and room for the card to lift.
    const pocket = envelope.current.getBoundingClientRect();
    const card = letter.current.getBoundingClientRect();
    const inset = pocket.width * 0.028;
    const lift = Math.max(0, Math.min(pocket.height * 0.29, card.top - 58));
    const scale = Math.min(
      (pocket.width - 2 * inset) / card.width,
      (window.innerHeight - card.top + lift - inset) / card.height,
    );
    // Rotate about the centre so both lower corners stay inside the pocket.
    const centreOffset = (card.height * (1 - scale)) / 2;
    const style = letter.current.style;
    style.setProperty("--tucked-y", (pocket.top - card.top + inset - centreOffset) + "px");
    style.setProperty("--tucked-scale", String(scale));
    style.setProperty("--lift-y", (-lift - centreOffset) + "px");
    style.setProperty("--pocket-edge", (card.bottom - pocket.bottom + inset) + "px");
    setOpening(true);
  };

  return (
    <section
      ref={scene}
      id="hero"
      className="invitation-scene"
      data-phase={isOpen ? "open" : opening ? "opening" : "sealed"}
    >
      <motion.div
        className="silk"
        aria-hidden="true"
        style={isOpen && !reduced ? { y: backdrop } : undefined}
      />

      {!isOpen && (
        <div className="cover" inert={opening}>
          <div className="cover-heading">
            <Lotus />
            <p className="cover-title">{ceremonyTitle[lang]}</p>
            <h1 className="couple-script" lang="en">
              {couple.groom.givenEn} <span>&amp;</span> {couple.bride.givenEn}
            </h1>
          </div>

          <button
            className="envelope"
            ref={envelope}
            type="button"
            onClick={unseal}
            aria-label={guestName ? openLabel + " · " + guestName : openLabel}
          >
            <span className="envelope-back" />
            <span className="flap-inside"><span /></span>
            <span className="pocket-rim">
              <span className="envelope-pocket">
                <span className="address">
                  <span>{isKm ? "សូមគោរពអញ្ជើញ" : "You are cordially invited"}</span>
                  {guestName && <bdi>{guestName}</bdi>}
                </span>
              </span>
            </span>
            <span className="flap-front"><span /></span>
            <span className="seal"><span className="wax" /></span>
          </button>

          <div className="cover-actions">
            <button type="button" onClick={unseal} className="unseal-button">
              <MailOpen size={20} strokeWidth={1.45} aria-hidden="true" />
              {openLabel}
            </button>
            <p className="cover-date">
              <time dateTime={eventDate.isoStart}>
                {isKm ? eventDate.fullKm : eventDate.fullEn}
              </time>
              <span aria-hidden="true" />
              {isKm ? "ខេត្តសៀមរាប" : "Siem Reap, Cambodia"}
            </p>
          </div>
        </div>
      )}

      <motion.div
        className="letter"
        ref={letter}
        style={isOpen && !reduced ? { transform, opacity } : undefined}
        inert={!isOpen}
        onAnimationEnd={(event) => {
          if (event.animationName === "letter-rise") onOpen();
        }}
      >
        <HeroSection lang={lang} guestName={guestName} isOpen={isOpen} />
      </motion.div>
    </section>
  );
}
