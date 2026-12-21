"use client";

import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { INVITATION_DATA, type Language } from "@/lib/invitation-data";
import { scrollToSection } from "./SmoothScrollProvider";
import { LivingPaper, type LetterPhase } from "./LivingPaper";
import { Butterflies } from "./Butterflies";

interface HeroSectionProps {
  lang: Language;
  guestName?: string;
  phase: LetterPhase;
}

export function HeroSection({ lang, guestName, phase }: HeroSectionProps) {
  const heading = useRef<HTMLHeadingElement>(null);
  const isOpen = phase === "open";
  const isKm = lang === "km";
  const { ceremonyTitle, couple, eventDate, venue } = INVITATION_DATA;

  useEffect(() => {
    if (isOpen) heading.current?.focus({ preventScroll: true });
  }, [isOpen]);

  return (
    <div className="letter-paper">
      <LivingPaper phase={phase} />
      <Butterflies flying={isOpen} />
      <img className="letter-crest" alt="" src="/images/khmer-crest-gold.png" width={129} height={155} />
      <h1 ref={heading} tabIndex={-1}>
        <span lang="km">{ceremonyTitle.km}</span>
        <span lang="en">{ceremonyTitle.en}</span>
      </h1>
      {guestName && (
        <p className="dedication">
          {isKm ? "សូមគោរពអញ្ជើញ" : "Dear"} <bdi>{guestName}</bdi>
        </p>
      )}
      <div className="couple">
        <p lang="km">{couple.groom.fullKm}</p>
        <p lang="en"><span>{couple.groom.familyEn}</span> {couple.groom.givenEn}</p>
        <span>&amp;</span>
        <p lang="km">{couple.bride.fullKm}</p>
        <p lang="en"><span>{couple.bride.familyEn}</span> {couple.bride.givenEn}</p>
      </div>
      <div className="letter-details">
        <time dateTime={eventDate.isoStart}>
          {isKm ? eventDate.fullKm : eventDate.fullEn}
        </time>
        <p>{isKm ? venue.titleKm : venue.titleEn}</p>
      </div>
      <a href="#families" className="read-on" onClick={scrollToSection}>
        {isKm ? "អូសចុះក្រោម" : "Scroll to explore"}
        <ChevronDown size={18} strokeWidth={1.3} aria-hidden="true" />
      </a>
    </div>
  );
}
