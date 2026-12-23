"use client";

import { useEffect, useLayoutEffect, useRef, type MouseEvent } from "react";
import { INVITATION_DATA, type Language } from "@/lib/invitation-data";
import {
  easeBack,
  easeInOut,
  easeOut,
  mix,
  part,
  usePinned,
  useScene,
} from "@/lib/scroll-scene";
import { ChanFlower, KhmerCrestDivider } from "./KhmerOrnaments";
import { Petals, type PetalsHandle } from "./Petals";
import { paintWords, Words } from "./Words";

interface ScrollNodes {
  rig: HTMLElement;
  body: HTMLElement;
  topRoller: HTMLElement;
  bottomRoller: HTMLElement;
  finials: HTMLElement[];
  seal: HTMLElement;
  seamGlow: HTMLElement;
  halo: HTMLElement;
  pearls: HTMLElement[];
  heading: HTMLElement;
  verseWrap: HTMLElement;
  closing: HTMLElement;
}

/**
 * Pinned Royal Unfurling Blessing Keepsake Scroll («សារប្រសិទ្ធពរជ័យ»)
 * Holds centered on screen as the guest scrolls: the closed golden Cambodian
 * scroll arrives sealed with the couple's monogram crest, the seal breaks in
 * golden light, the sculpted antique-gold rollers physically roll apart to
 * reveal the Royal Midnight Navy silk blessing, the 4 pastel silk pearls bloom,
 * the sacred Khmer blessing writes in word-by-word, and golden petals shower.
 */
export function BlessingSection({
  lang,
  guestName,
}: {
  lang: Language;
  guestName?: string;
}) {
  const isKm = lang === "km";
  const pinned = usePinned();
  const trackRef = useRef<HTMLDivElement>(null);
  const nodesRef = useRef<ScrollNodes | null>(null);
  const halfHeightRef = useRef(0);
  const lastProgressRef = useRef(0);
  const petalsRef = useRef<PetalsHandle>(null);
  const sealBurstRef = useRef(false);
  const showeredRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(window.clearTimeout);
      timersRef.current = [];
    };
  }, []);

  // Cache every animated node & measured scroll height once so scrolling has zero DOM queries.
  useLayoutEffect(() => {
    const root = trackRef.current;
    if (!root || !pinned) {
      nodesRef.current = null;
      return;
    }
    const body = root.querySelector<HTMLElement>(".blessing-keepsake");
    const rig = root.querySelector<HTMLElement>(".blessing-scroll-rig");
    const topRoller = root.querySelector<HTMLElement>(".blessing-roller-top");
    const bottomRoller = root.querySelector<HTMLElement>(".blessing-roller-bottom");
    const seal = root.querySelector<HTMLElement>(".blessing-wax-seal");
    const seamGlow = root.querySelector<HTMLElement>(".blessing-seam-glow");
    const halo = root.querySelector<HTMLElement>(".blessing-halo");
    const heading = root.querySelector<HTMLElement>(".blessing-heading-block");
    const verseWrap = root.querySelector<HTMLElement>(".blessing-verse-block");
    const closing = root.querySelector<HTMLElement>(".blessing-closing-block");
    if (
      !body ||
      !rig ||
      !topRoller ||
      !bottomRoller ||
      !seal ||
      !seamGlow ||
      !halo ||
      !heading ||
      !verseWrap ||
      !closing
    ) {
      return;
    }

    nodesRef.current = {
      rig,
      body,
      topRoller,
      bottomRoller,
      finials: [...root.querySelectorAll<HTMLElement>(".blessing-finial")],
      seal,
      seamGlow,
      halo,
      pearls: [...root.querySelectorAll<HTMLElement>(".blessing-pearl")],
      heading,
      verseWrap,
      closing,
    };

    const applyUnroll = (p: number) => {
      const unroll = easeInOut(part(p, 0.16, 0.62));
      const clipPx = (1 - unroll) * halfHeightRef.current;
      body.style.clipPath =
        clipPx > 0.5 ? `inset(${clipPx.toFixed(1)}px 0 ${clipPx.toFixed(1)}px 0)` : "none";
      topRoller.style.transform = `translate3d(0, ${clipPx.toFixed(1)}px, 0)`;
      bottomRoller.style.transform = `translate3d(0, ${(-clipPx).toFixed(1)}px, 0)`;
    };

    const measure = () => {
      halfHeightRef.current = Math.max(0, body.offsetHeight / 2 - 2);
      applyUnroll(lastProgressRef.current);
    };
    measure();
    const observer =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    observer?.observe(body);

    return () => {
      observer?.disconnect();
      rig.style.transform = rig.style.opacity = "";
      body.style.clipPath = "";
      body.style.removeProperty("--foil");
      topRoller.style.transform = "";
      bottomRoller.style.transform = "";
      seal.style.opacity = seal.style.transform = "";
      seamGlow.style.opacity = seamGlow.style.transform = "";
      halo.style.opacity = "";
      heading.style.transform = heading.style.opacity = "";
      closing.style.transform = closing.style.opacity = "";
      for (const el of nodesRef.current?.finials ?? []) el.style.transform = "";
      for (const el of nodesRef.current?.pearls ?? []) {
        el.style.transform = el.style.opacity = "";
      }
      nodesRef.current = null;
    };
  }, [pinned]);

  useScene(
    trackRef,
    "pin",
    pinned,
    (p) => {
      lastProgressRef.current = p;
      const n = nodesRef.current;
      if (!n) return;

      // 1. Regal 3D lift of the closed golden scroll at center screen
      const lift = easeOut(part(p, 0, 0.24));
      n.rig.style.opacity = String(mix(0.42, 1, part(p, 0, 0.1)));
      n.rig.style.transform =
        lift < 0.999
          ? `translate3d(0, ${(1 - lift) * 28}px, 0) rotateX(${(1 - lift) * 14}deg) scale(${mix(0.92, 1, lift)})`
          : "";

      // 2. Royal wax monogram seal hovers over the closed seam, then spins & lifts away
      const sealBreak = easeInOut(part(p, 0.08, 0.25));
      n.seal.style.opacity = String(Math.max(0, 1 - part(p, 0.12, 0.25)).toFixed(3));
      n.seal.style.transform =
        `translate3d(-50%, calc(-50% + ${(sealBreak * -34).toFixed(1)}px), 0) scale(${mix(1, 1.48, sealBreak).toFixed(3)}) rotate(${(sealBreak * 72).toFixed(1)}deg)`;
      if (p >= 0.14 && !sealBurstRef.current) {
        sealBurstRef.current = true;
        const box = n.body.getBoundingClientRect();
        petalsRef.current?.burst(box.left + box.width / 2, box.top + box.height / 2, 0, 34);
      } else if (p < 0.05) {
        sealBurstRef.current = false;
      }

      // 3. Sculpted golden scroll rollers glide symmetrically apart to unfurl the silk
      const unroll = easeInOut(part(p, 0.16, 0.62));
      const clipPx = (1 - unroll) * halfHeightRef.current;
      n.body.style.clipPath =
        clipPx > 0.5 ? `inset(${clipPx.toFixed(1)}px 0 ${clipPx.toFixed(1)}px 0)` : "none";
      n.topRoller.style.transform = `translate3d(0, ${clipPx.toFixed(1)}px, 0)`;
      n.bottomRoller.style.transform = `translate3d(0, ${(-clipPx).toFixed(1)}px, 0)`;

      // Spin the four golden Phka Chan roller finials as the scroll unrolls
      const spin = (1 - unroll) * 250;
      for (let i = 0; i < n.finials.length; i++) {
        const dir = i % 2 === 0 ? -1 : 1;
        n.finials[i].style.transform = `rotate(${(spin * dir).toFixed(1)}deg)`;
      }

      // Golden seam light flares as the seal breaks, then yields to the ambient silk halo
      const seam = Math.sin(part(p, 0.04, 0.5) * Math.PI);
      n.seamGlow.style.opacity = String((seam * 0.96).toFixed(3));
      n.seamGlow.style.transform = `scaleX(${mix(0.32, 1.12, part(p, 0.04, 0.42)).toFixed(3)}) scaleY(${mix(0.7, 2.2, seam).toFixed(3)})`;
      n.halo.style.opacity = String(mix(0.18, 0.95, easeOut(part(p, 0.22, 0.72))).toFixed(3));

      // 4. Diagonal antique gold-foil reflection sweeping across the midnight navy silk
      n.body.style.setProperty("--foil", `${mix(140, -45, part(p, 0.24, 0.94)).toFixed(1)}%`);

      // 5. Four sacred silk pearls bloom sequentially in elastic spring harmony
      for (let i = 0; i < n.pearls.length; i++) {
        const pt = part(p, 0.42 + i * 0.055, 0.64 + i * 0.055);
        const pop = easeBack(pt);
        n.pearls[i].style.transform = `scale(${Math.max(0, pop).toFixed(3)})`;
        n.pearls[i].style.opacity = String(easeOut(pt).toFixed(3));
      }

      // 6. Gold-foil title rise, word-by-word sacred Khmer blessing calligraphy, and signature
      const head = easeOut(part(p, 0.46, 0.68));
      n.heading.style.opacity = String(head.toFixed(3));
      n.heading.style.transform = `translate3d(0, ${((1 - head) * 18).toFixed(1)}px, 0)`;

      paintWords(n.verseWrap, part(p, 0.52, 0.86));

      const close = easeOut(part(p, 0.68, 0.88));
      n.closing.style.opacity = String(close.toFixed(3));
      n.closing.style.transform = `translate3d(0, ${((1 - close) * 16).toFixed(1)}px, 0)`;

      // 7. Celebratory jasmine-petal & gold-dust shower right as the scroll opens fully
      if (p >= 0.7 && !showeredRef.current) {
        showeredRef.current = true;
        const box = n.body.getBoundingClientRect();
        const cx = box.left + box.width / 2;
        const cy = box.top + box.height * 0.36;
        petalsRef.current?.burst(cx, cy, 26, 52);
        const t = window.setTimeout(() => {
          petalsRef.current?.burst(cx, cy + box.height * 0.14, 16, 30);
        }, 300);
        timersRef.current.push(t);
      } else if (p < 0.12) {
        showeredRef.current = false;
      }
    },
    lang,
  );

  // Tapping anywhere on the keepsake scroll gently showers golden dust & jasmine petals.
  const handleScrollTap = (e: MouseEvent<HTMLDivElement>) => {
    petalsRef.current?.burst(e.clientX, e.clientY, 14, 30);
  };

  const trimmedGuest = guestName?.trim();

  return (
    <section
      id="blessing"
      className="relative border-t border-[#212739]/10"
      aria-labelledby="blessing-title"
    >
      <div ref={trackRef} className="blessing-track" data-pinned={pinned}>
        <div className="stage blessing-pin-stage">
          {/* Full-stage petal canvas for celebratory golden showers without clipping */}
          <Petals ref={petalsRef} ambient={false} />

          <div className="blessing-stage mx-auto w-full max-w-[720px]">
            <div className="relative z-10 text-center mb-4 sm:mb-6">
              <p className="font-ceremonial text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#8C661C]">
                Four Sacred Khmer Blessings
              </p>
              <p className="mt-1 khmer-display text-xl sm:text-3xl text-[#212739] !py-0.5">
                <Words lang={lang} text={isKm ? "សូមប្រសិទ្ធពរជ័យជូនភ្ញៀវកិត្តិយស" : "Our Blessings to You"} />
              </p>
            </div>

            <div className="blessing-halo" aria-hidden="true" />

            <div className="blessing-scroll-rig">
              {/* Top Sculpted Cambodian Gold Scroll Roller */}
              <div className="blessing-roller blessing-roller-top" aria-hidden="true">
                <ChanFlower tint="gold" className="blessing-finial" />
                <ChanFlower tint="gold" className="blessing-finial" />
              </div>

              {/* Golden light emerging from the scroll seam as the two rollers part */}
              <div className="blessing-seam-glow" aria-hidden="true" />

              {/* Wax monogram seal over the closed scroll seam (only while pinned) */}
              {pinned && (
                <img
                  src="/images/monogram-seal.webp"
                  width={92}
                  height={92}
                  alt=""
                  aria-hidden="true"
                  className="blessing-wax-seal"
                />
              )}

              {/* Royal Midnight Navy & Gold-Kbach Personal Blessing Keepsake */}
              <div
                className="blessing-keepsake text-center text-[#fff6e4] cursor-pointer"
                onClick={handleScrollTap}
                title={
                  isKm
                    ? "ប៉ះដើម្បីប្រោះព្រំផ្កាពរជ័យ"
                    : "Tap anywhere for a shower of golden blessings"
                }
              >
                <div className="silk" aria-hidden="true" />
                <div className="blessing-keepsake-arch" aria-hidden="true" />
                <div className="blessing-keepsake-hem" aria-hidden="true" />

                <div className="relative z-10 px-6 py-8 sm:px-11 sm:py-12">
                  {/* Four glowing dress-code silk pearls symbolizing អាយុ វណ្ណៈ សុខៈ ពលៈ */}
                  <div
                    className="flex items-center justify-center gap-3"
                    aria-hidden="true"
                  >
                    {INVITATION_DATA.guestBlessings.map((p) => (
                      <span
                        key={p.id}
                        className="blessing-pearl"
                        style={{
                          backgroundColor: p.hex,
                          boxShadow: `0 0 14px ${p.hex}`,
                        }}
                      />
                    ))}
                  </div>

                  <div className="blessing-heading-block">
                    <p className="mt-4 sm:mt-5 flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[11px] sm:text-xs text-[#e7ca84]">
                      {isKm ? (
                        <>
                          <span className="khmer-body font-medium text-[#f2da9a]">
                            សារប្រសិទ្ធពរជ័យ
                          </span>
                          <span aria-hidden="true" className="opacity-65">
                            ·
                          </span>
                          <span className="font-ceremonial text-[10px] sm:text-[11px] tracking-[0.24em] uppercase">
                            Personal Blessing Keepsake
                          </span>
                        </>
                      ) : (
                        <span className="font-ceremonial text-[10px] sm:text-[11px] tracking-[0.26em] uppercase">
                          Personal Blessing Keepsake
                        </span>
                      )}
                    </p>

                    <h2
                      id="blessing-title"
                      className="mt-2 sm:mt-2.5 khmer-display text-2xl sm:text-[2rem] text-foil-on-navy text-balance"
                    >
                      {trimmedGuest
                        ? isKm
                          ? `សូមគោរពជូនពរ ${trimmedGuest}`
                          : `With Warmest Blessings to ${trimmedGuest}`
                        : isKm
                          ? "សូមគោរពជូនពរភ្ញៀវកិត្តិយសជាទីគោរព"
                          : "With Warmest Blessings to Our Honored Guest"}
                    </h2>
                  </div>

                  <div className="blessing-verse-block mt-3.5 sm:mt-4 mx-auto max-w-[540px]">
                    <p className="text-sm sm:text-[16px] leading-relaxed text-[#fff6e4]/92 khmer-body text-pretty">
                      <Words
                        driven={pinned}
                        lang={lang}
                        text={
                          isKm
                            ? "សូមជូនពរលោកអ្នក និងក្រុមគ្រួសារ ជួបប្រទះតែ\u200Bពុទ្ធ\u2060ពរ\u200Bទាំងបួនប្រការ គឺ អាយុ វណ្ណៈ សុខៈ ពលៈ កុំបីឃ្លៀងឃ្លាតឡើយ។ សូមឱ្យគ្រប់ជំហាននៃជីវិត ពោរពេញដោយស្នាមញញឹម សុខដុមរមនា និងជោគជ័យជារៀងរហូត។"
                            : "May the Four Sacred Khmer Blessings — longevity, luminous grace, serene happiness, and enduring strength — remain ever with you and your family. May every path ahead be filled with peace, laughter, and lasting prosperity."
                        }
                      />
                    </p>
                  </div>

                  <div className="blessing-closing-block">
                    <KhmerCrestDivider tone="dark" className="my-5 sm:my-7" />

                    <div className="flex flex-col items-center gap-1.5">
                      <p className="khmer-body text-sm sm:text-[16px] font-medium text-[#FDFED2] text-balance">
                        {isKm
                          ? `ដោយក្តីគោរពដ៏ជ្រាលជ្រៅពី ${INVITATION_DATA.couple.groom.givenKm} និង ${INVITATION_DATA.couple.bride.givenKm} ព្រមទាំងគ្រួសារទាំងសងខាង`
                          : `With deepest love & gratitude from ${INVITATION_DATA.couple.groom.givenEn} & ${INVITATION_DATA.couple.bride.givenEn} and both families`}
                      </p>
                      <p className="font-serif italic text-xs sm:text-sm text-[#C2B6D6]">
                        {INVITATION_DATA.eventDate.fullEn} · Siem Reap, Cambodia
                      </p>
                    </div>
                  </div>
                </div>

                <div className="blessing-keepsake-hem" aria-hidden="true" />
              </div>

              {/* Bottom Sculpted Cambodian Gold Scroll Roller */}
              <div className="blessing-roller blessing-roller-bottom" aria-hidden="true">
                <ChanFlower tint="gold" className="blessing-finial" />
                <ChanFlower tint="gold" className="blessing-finial" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
