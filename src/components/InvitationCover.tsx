"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { MailOpen } from "lucide-react";
import { INVITATION_DATA, type Language } from "@/lib/invitation-data";
import { HeroSection } from "./HeroSection";
import { Petals, type PetalsHandle } from "./Petals";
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
  const petals = useRef<PetalsHandle>(null);
  const isKm = lang === "km";
  const { couple, eventDate, ceremonyTitle } = INVITATION_DATA;
  const phase = isOpen ? "open" : opening ? "opening" : "sealed";
  const openLabel = isKm ? "បើកធៀបអញ្ជើញ" : "Open Invitation";

  // Gold dust as the wax lifts, then petals as the letter leaves the pocket.
  useEffect(() => {
    if (!opening || !envelope.current) return;
    const box = envelope.current.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const timers = [
      window.setTimeout(() => petals.current?.burst(x, box.top + box.height * 0.55, 0, 70), 230),
      window.setTimeout(() => petals.current?.burst(x, box.top + box.height * 0.3, 34, 46), 1620),
    ];
    return () => timers.forEach(window.clearTimeout);
  }, [opening]);

  const scatter = (event: MouseEvent) => {
    if ((event.target as Element).closest("a")) return;
    petals.current?.burst(event.clientX, event.clientY, 7, 14);
  };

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
    // The envelope hovers while sealed. Measure it at rest, then settle there.
    const hover = new DOMMatrix(getComputedStyle(envelope.current).transform).m42;
    const pocketTop = pocket.top - hover;
    const pocketBottom = pocket.bottom - hover;
    envelope.current.style.setProperty("--hover-y", hover + "px");
    const inset = pocket.width * 0.028;
    const lift = Math.max(0, Math.min(pocket.height * 0.29, card.top - 58));
    const scale = Math.min(
      (pocket.width - 2 * inset) / card.width,
      (window.innerHeight - card.top + lift - inset) / card.height,
    );
    // Rotate about the centre so both lower corners stay inside the pocket.
    const centreOffset = (card.height * (1 - scale)) / 2;
    const style = letter.current.style;
    style.setProperty("--tucked-y", (pocketTop - card.top + inset - centreOffset) + "px");
    style.setProperty("--tucked-scale", String(scale));
    style.setProperty("--lift-y", (-lift - centreOffset) + "px");
    style.setProperty("--pocket-edge", (card.bottom - pocketBottom + inset) + "px");
    setOpening(true);
  };

  return (
    <section
      id="hero"
      className="invitation-scene"
      data-phase={phase}
    >
      <div className="silk" aria-hidden="true" />
      <div className="halo" aria-hidden="true" />
      <Petals ref={petals} />

      {!isOpen && (
        <div className="cover" inert={opening}>
          <div className="cover-heading">
            <Lotus />
            <p className="cover-title">{ceremonyTitle[lang]}</p>
            <h1 className="couple-script" lang="en">
              {couple.groom.coverEn} <span>&amp;</span> {couple.bride.givenEn}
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

      <div
        className="letter"
        ref={letter}
        inert={!isOpen}
        onClick={isOpen ? scatter : undefined}
        onAnimationEnd={(event) => {
          if (event.animationName === "letter-rise") onOpen();
        }}
      >
        <HeroSection lang={lang} guestName={guestName} phase={phase} />
      </div>
    </section>
  );
}
