"use client";

import { useLayoutEffect, useRef } from "react";
import { INVITATION_DATA, type Language } from "@/lib/invitation-data";
import { easeBack, easeInOut, easeOut, mix, part, useMotionAllowed, useScene } from "@/lib/scroll-scene";
import { Chan, ChanFlower, type ChanTint } from "./KhmerOrnaments";

function ParentsPanel({ side, lang }: { side: "groomSide" | "brideSide"; lang: Language }) {
  const ref = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const crownRef = useRef<SVGElement | null>(null);
  const motion = useMotionAllowed();
  const parents = INVITATION_DATA.parents[side];
  const turn = side === "groomSide" ? 1 : -1;
  const isKm = lang === "km";

  useLayoutEffect(() => {
    crownRef.current = ref.current?.querySelector<SVGElement>(".panel-crown") ?? null;
  }, []);

  // Each family's panel opens on its outer edge, like a folding screen.
  useScene(ref, "reveal", motion, (p) => {
    const panel = panelRef.current;
    if (!panel) return;
    const t = easeOut(p);
    panel.style.transform = `translate3d(0, ${(1 - t) * 70}px, 0) rotateY(${(1 - t) * 96 * turn}deg)`;
    panel.style.setProperty("--shade", String((1 - t) * 0.8));
    panel.style.setProperty("--foil", `${mix(130, -30, p)}%`);
    const bloom = easeBack(part(p, 0.6, 1));
    if (crownRef.current) {
      crownRef.current.style.transform = `rotate(${(1 - bloom) * -180}deg) scale(${Math.max(0, bloom)})`;
    }
  });

  return (
    <div ref={ref} className="screen">
      <div ref={panelRef} className="screen-panel cotton-card-stock" style={{ transformOrigin: turn > 0 ? "0 50%" : "100% 50%" }}>
        <ChanFlower className="panel-crown" tint={side === "groomSide" ? "sky" : "lavender"} />
        <p className={`panel-heading text-[#80590f] ${isKm ? "khmer-body text-sm font-medium" : "font-ceremonial text-xs tracking-[0.18em] uppercase"}`}>
          {isKm ? parents.headingKm : parents.headingEn}
        </p>
        <p className="mt-6 khmer-body text-xl sm:text-2xl font-semibold">{parents.fatherKm}</p>
        <p className="font-serif text-lg sm:text-xl text-[#212739]/80">{parents.fatherEn}</p>
        <div className="panel-rule" aria-hidden="true"><ChanFlower /></div>
        <p className="khmer-body text-xl sm:text-2xl font-semibold">{parents.motherKm}</p>
        <p className="font-serif text-lg sm:text-xl text-[#212739]/80">{parents.motherEn}</p>
      </div>
    </div>
  );
}

const TINTS: ChanTint[] = ["cream", "lavender", "gold", "sky"];
const BLOOMS = 7;
const STRAND = Array.from({ length: BLOOMS }, (_, i) => {
  const t = i / (BLOOMS - 1), s = 1 - t;
  return {
    x: s ** 3 * 200 + 3 * s * s * t * 200 + 3 * s * t * t * 330 + t ** 3 * 410,
    y: s ** 3 * 0 + 3 * s * s * t * 84 + 3 * s * t * t * 96 + t ** 3 * 100,
  };
});

/** Two strands of phka chan, one from each family, joined above the couple. */
function Garland() {
  return (
    <svg className="garland" viewBox="0 0 820 128" aria-hidden="true">
      {[1, -1].map((side) => (
        <g key={side} transform={side > 0 ? undefined : "translate(820 0) scale(-1 1)"}>
          <path className="garland-vine" pathLength={1} d="M200 0C200 84 330 96 410 100" />
          {STRAND.slice(0, side > 0 ? BLOOMS : BLOOMS - 1).map(({ x, y }, i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${i === BLOOMS - 1 ? 0.52 : 0.24 + (i % 2) * 0.1})`}>
              <g className="garland-bloom" data-at={i / BLOOMS}><Chan tint={i === BLOOMS - 1 ? "gold" : TINTS[i % 4]} /></g>
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

export function FamiliesSection({ lang }: { lang: Language }) {
  const garland = useRef<HTMLDivElement>(null);
  const garlandNodes = useRef<{ vines: SVGPathElement[]; blooms: { el: SVGGElement; at: number }[] } | null>(null);
  const couple = useRef<HTMLDivElement>(null);
  const coupleNodes = useRef<HTMLElement[]>([]);
  const motion = useMotionAllowed();
  const isKm = lang === "km";
  const { groom, bride } = INVITATION_DATA.couple;

  useLayoutEffect(() => {
    if (garland.current) {
      garlandNodes.current = {
        vines: [...garland.current.querySelectorAll<SVGPathElement>(".garland-vine")],
        blooms: [...garland.current.querySelectorAll<SVGGElement>(".garland-bloom")].map((el) => ({
          el,
          at: Number(el.dataset.at) * 0.68,
        })),
      };
    }
    if (couple.current) {
      coupleNodes.current = [...couple.current.querySelectorAll<HTMLElement>(".couple-name, .union")];
    }
  }, []);

  useScene(garland, "reveal", motion, (p) => {
    const g = garlandNodes.current;
    if (!g) return;
    const vineOffset = String(1 - part(p, 0.05, 0.8));
    for (let i = 0; i < g.vines.length; i++) g.vines[i].style.strokeDashoffset = vineOffset;
    for (let i = 0; i < g.blooms.length; i++) {
      const { el, at } = g.blooms[i];
      const t = easeBack(part(p, at + 0.06, at + 0.32));
      el.style.transform = `rotate(${(1 - t) * -140}deg) scale(${Math.max(0, t)})`;
    }
  });

  useScene(couple, "reveal", motion, (p, el) => {
    const [left, union, right] = coupleNodes.current;
    if (!left || !union || !right) return;
    const meet = easeInOut(part(p, 0.12, 0.95));
    const lift = 1 - easeOut(p);
    el.style.setProperty("--foil", `${mix(130, -30, part(p, 0.3, 1))}%`);
    el.style.transform = `perspective(1200px) translate3d(0, ${lift * 80}px, 0) rotateX(${lift * -34}deg)`;
    left.style.transform = `translate3d(${(1 - meet) * -46}%, 0, 0)`;
    right.style.transform = `translate3d(${(1 - meet) * 46}%, 0, 0)`;
    left.style.opacity = right.style.opacity = String(part(p, 0.15, 0.7));
    const bloom = easeBack(part(p, 0.4, 1));
    union.style.transform = `rotate(${(1 - meet) * -200}deg) scale(${Math.max(0, bloom)})`;
  });

  return (
    <section className="relative px-5 sm:px-6 pt-14 pb-24 sm:pt-16 sm:pb-28 overflow-clip" aria-labelledby="welcome">
      <div className="relative mx-auto max-w-[860px] text-center text-[#212739]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-14 sm:gap-10">
          <ParentsPanel side="groomSide" lang={lang} />
          <ParentsPanel side="brideSide" lang={lang} />
        </div>
        <div ref={garland}><Garland /></div>
        <div ref={couple} className="couple-plate">
          {[groom, null, bride].map((person) => person ? (
            <div key={person.fullEn} className="couple-name">
              <p className={`text-[#ebd2a2] ${isKm ? "khmer-body text-base font-medium" : "font-ceremonial text-xs tracking-[0.2em] uppercase"}`}>
                {isKm ? person.roleKm : person.roleEn}
              </p>
              <p className="khmer-display text-[1.9rem] sm:text-[2.1rem] text-foil-on-navy">{person.fullKm}</p>
              <p className="font-serif text-xl sm:text-2xl text-[#fff6e4]">{person.fullEn}</p>
            </div>
          ) : (
            <svg key="union" className="union" viewBox="-60 -60 120 120" aria-hidden="true">
              <Chan />
              <path d="M0 11C-13 1 -13 -9 -6.4 -9Q-1.4 -9 0 -3.8Q1.4 -9 6.4 -9C13 -9 13 1 0 11Z" fill="#b93a35" stroke="#ffe9ae" strokeWidth="1.6" />
            </svg>
          ))}
        </div>
      </div>
    </section>
  );
}
