"use client";

import { useRef } from "react";
import { INVITATION_DATA, type Language } from "@/lib/invitation-data";
import { clamp, easeInOut, easeOut, mix, part, useMotionAllowed, useScene } from "@/lib/scroll-scene";
import { KhmerCrestDivider } from "./KhmerOrnaments";

function ParentsPanel({ side, lang }: { side: "groomSide" | "brideSide"; lang: Language }) {
  const ref = useRef<HTMLDivElement>(null);
  const motion = useMotionAllowed();
  const parents = INVITATION_DATA.parents[side];
  const turn = side === "groomSide" ? 1 : -1;
  const isKm = lang === "km";

  // Each family's panel opens on its outer edge, like a folding screen.
  useScene(ref, "reveal", motion, (p, el) => {
    const t = easeOut(p);
    const panel = el.firstElementChild as HTMLElement;
    panel.style.transform = `translateY(${(1 - t) * 70}px) rotateY(${(1 - t) * 96 * turn}deg)`;
    panel.style.setProperty("--shade", String((1 - t) * 0.8));
    panel.style.setProperty("--foil", `${mix(130, -30, p)}%`);
  });

  return (
    <div ref={ref} className="screen">
      <div className="screen-panel cotton-card-stock" style={{ transformOrigin: turn > 0 ? "0 50%" : "100% 50%" }}>
        <p className={`text-xs text-[#8C661C] ${isKm ? "khmer-body font-medium" : "font-ceremonial tracking-[0.18em] uppercase"}`}>
          {isKm ? parents.headingKm : parents.headingEn}
        </p>
        <p className="mt-4 khmer-body text-lg sm:text-xl font-semibold">{parents.fatherKm}</p>
        <p className="font-serif text-lg sm:text-xl text-[#212739]/80">{parents.fatherEn}</p>
        <p className="my-2 text-[10px] text-[#B88E37]" aria-hidden="true">◆</p>
        <p className="khmer-body text-lg sm:text-xl font-semibold">{parents.motherKm}</p>
        <p className="font-serif text-lg sm:text-xl text-[#212739]/80">{parents.motherEn}</p>
      </div>
    </div>
  );
}

export function FamiliesSection({ lang }: { lang: Language }) {
  const section = useRef<HTMLElement>(null);
  const couple = useRef<HTMLDivElement>(null);
  const motion = useMotionAllowed();
  const isKm = lang === "km";
  const { groom, bride } = INVITATION_DATA.couple;

  // One gold thread runs through both families and ties the knot.
  useScene(section, "pass", motion, (p, el) => {
    // Unrolled from the top. Dashes would break up in a stretched drawing.
    const thread = el.querySelector<SVGElement>(".thread")!;
    thread.style.clipPath = `inset(0 0 ${(1 - part(p, 0.12, 0.66)) * 100}% 0)`;
  });

  useScene(couple, "reveal", motion, (p, el) => {
    const meet = easeInOut(part(p, 0.1, 0.95));
    const [left, knot, right] = [...el.children] as HTMLElement[];
    left.style.transform = `perspective(900px) translateX(${(1 - meet) * -62}%) rotateY(${(1 - meet) * 48}deg)`;
    right.style.transform = `perspective(900px) translateX(${(1 - meet) * 62}%) rotateY(${(1 - meet) * -48}deg)`;
    left.style.opacity = right.style.opacity = String(part(p, 0.08, 0.6));
    knot.style.transform = `scale(${mix(0.3, 1, meet)}) rotate(${(1 - meet) * -200}deg)`;
    knot.style.opacity = String(part(p, 0.3, 0.7));
    knot.querySelectorAll<SVGPathElement>("path").forEach((path, i) => {
      path.style.strokeDashoffset = String(1 - clamp(part(p, 0.4 + i * 0.12, 0.86 + i * 0.12)));
    });
  });

  return (
    <section ref={section} className="relative px-6 pt-10 pb-24 sm:pt-16 sm:pb-32 overflow-clip" aria-labelledby="welcome">
      <svg className="thread" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path vectorEffect="non-scaling-stroke"
          d="M50 0C50 8 4 10 6 24C8 38 95 34 94 50C93 64 8 58 18 70C26 78 50 74 50 84" />
      </svg>
      <div className="relative mx-auto max-w-[820px] text-center text-[#212739]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10">
          <ParentsPanel side="groomSide" lang={lang} />
          <ParentsPanel side="brideSide" lang={lang} />
        </div>
        <KhmerCrestDivider tone="light" className="my-14" />
        <div ref={couple} className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-4">
          {[groom, null, bride].map((person) => person ? (
            <div key={person.fullEn}>
              <p className={`text-xs text-[#8C661C] ${isKm ? "khmer-body" : "font-ceremonial tracking-[0.2em] uppercase"}`}>
                {isKm ? person.roleKm : person.roleEn}
              </p>
              <p className="khmer-display text-[1.7rem] sm:text-3xl">{person.fullKm}</p>
              <p className="font-serif text-xl text-[#212739]/80">{person.fullEn}</p>
            </div>
          ) : (
            <svg key="knot" className="knot" viewBox="0 0 120 80" aria-hidden="true">
              <path pathLength={1} d="M4 58C24 58 34 52 46 38C58 22 78 14 88 28C98 44 78 60 60 40C42 20 22 36 32 52C42 66 62 58 74 42C86 28 96 22 116 22" />
              <path pathLength={1} d="M60 70C46 60 40 54 44 47C48 41 57 43 60 50C63 43 72 41 76 47C80 54 74 60 60 70Z" />
            </svg>
          ))}
        </div>
      </div>
    </section>
  );
}
