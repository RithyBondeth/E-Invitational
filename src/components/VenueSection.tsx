"use client";

import { useLayoutEffect, useRef } from "react";
import { INVITATION_DATA, toKhmerDigits, type Language } from "@/lib/invitation-data";
import { easeBack, easeInOut, easeOut, mix, part, usePinned, useScene } from "@/lib/scroll-scene";
import { MapIllustration } from "./MapIllustration";
import { Words } from "./Words";

interface VenueNodes {
  folio: HTMLElement;
  routeTrace: SVGPathElement | null;
  routeGlow: SVGPathElement | null;
  compassDial: SVGGElement | null;
  chevrons: SVGElement[];
  distances: SVGGElement[];
  venueHalo: SVGGElement | null;
  venuePin: SVGGElement | null;
  venueBanner: SVGGElement | null;
  steps: HTMLElement[];
  bars: HTMLElement[];
}

/**
 * Pinned Royal Journey Direction Map section.
 * As the guest scrolls through the stage, the cotton-stock map folio unfolds in 3D,
 * the compass settles North, the golden-crimson journey path draws step by step
 * from Charles de Gaulle Ave along SOS Road to the Bride's Residence, and the
 * destination pin + banner bloom right upon arrival.
 */
export function VenueSection({ lang }: { lang: Language }) {
  const isKm = lang === "km";
  const { venue } = INVITATION_DATA;
  const steps = isKm ? venue.directionsKm : venue.directionsEn;
  const trackRef = useRef<HTMLDivElement>(null);
  const nodesRef = useRef<VenueNodes | null>(null);
  const pinned = usePinned();

  useLayoutEffect(() => {
    const root = trackRef.current;
    const folio = root?.querySelector<HTMLElement>(".venue-folio") ?? null;
    if (!root || !folio || !pinned) {
      nodesRef.current = null;
      return;
    }

    const routeTrace = folio.querySelector<SVGPathElement>(".map-route-trace");
    const routeGlow = folio.querySelector<SVGPathElement>(".map-route-glow");
    const compassDial = folio.querySelector<SVGGElement>(".map-compass-dial");
    const chevrons = [...folio.querySelectorAll<SVGElement>(".map-chevron")];
    const distances = [...folio.querySelectorAll<SVGGElement>(".map-distance")];
    const venueHalo = folio.querySelector<SVGGElement>(".map-venue-halo");
    const venuePin = folio.querySelector<SVGGElement>(".map-venue-pin");
    const venueBanner = folio.querySelector<SVGGElement>(".map-venue-banner");
    const stepEls = [...folio.querySelectorAll<HTMLElement>(".venue-step-card")];
    const bars = [...folio.querySelectorAll<HTMLElement>(".venue-dots i")];

    if (routeTrace) routeTrace.style.strokeDasharray = "1";
    if (routeGlow) routeGlow.style.strokeDasharray = "1";

    nodesRef.current = {
      folio,
      routeTrace,
      routeGlow,
      compassDial,
      chevrons,
      distances,
      venueHalo,
      venuePin,
      venueBanner,
      steps: stepEls,
      bars,
    };

    return () => {
      folio.style.transform = folio.style.opacity = "";
      folio.style.removeProperty("--foil");
      if (routeTrace) routeTrace.style.strokeDasharray = routeTrace.style.strokeDashoffset = "";
      if (routeGlow) routeGlow.style.strokeDasharray = routeGlow.style.strokeDashoffset = "";
      if (compassDial) compassDial.style.transform = "";
      for (const el of chevrons) el.style.opacity = el.style.transform = "";
      for (const el of distances) el.style.opacity = el.style.transform = "";
      if (venueHalo) venueHalo.style.opacity = venueHalo.style.transform = "";
      if (venuePin) venuePin.style.opacity = venuePin.style.transform = "";
      if (venueBanner) venueBanner.style.opacity = venueBanner.style.transform = "";
      for (const el of stepEls) {
        el.style.opacity = el.style.transform = "";
        el.removeAttribute("data-reached");
      }
      for (const bar of bars) bar.style.transform = "";
      nodesRef.current = null;
    };
  }, [pinned]);

  useScene(trackRef, "pin", pinned, (p) => {
    const n = nodesRef.current;
    if (!n) return;

    // 1. 3D architectural folio unfold + sunlight sheen sweep
    const open = easeOut(part(p, 0, 0.22));
    n.folio.style.opacity = String(mix(0.35, 1, part(p, 0, 0.12)));
    n.folio.style.transform =
      open < 0.999
        ? `perspective(1500px) translate3d(0, ${(1 - open) * 32}px, 0) rotateX(${(1 - open) * 18}deg) scale(${mix(0.91, 1, open)})`
        : "";
    n.folio.style.setProperty("--foil", `${mix(138, -42, part(p, 0.08, 0.92)).toFixed(1)}%`);

    if (n.compassDial) {
      const spin = easeOut(part(p, 0.04, 0.36));
      n.compassDial.style.transform = `rotate(${((1 - spin) * -125).toFixed(1)}deg)`;
    }

    // 2. Live scroll-drawn crimson & gold journey path across Siem Reap
    const draw = easeInOut(part(p, 0.12, 0.78));
    const offset = String((1 - draw).toFixed(4));
    if (n.routeTrace) n.routeTrace.style.strokeDashoffset = offset;
    if (n.routeGlow) n.routeGlow.style.strokeDashoffset = offset;

    // 3. Directional chevrons & distance callout pills bloom as the route passes each turn
    for (let i = 0; i < n.chevrons.length; i++) {
      const at = 0.16 + i * 0.11;
      const t = easeBack(part(p, at, at + 0.12));
      n.chevrons[i].style.opacity = String(part(p, at, at + 0.06));
      n.chevrons[i].style.transform = `scale(${Math.max(0, t).toFixed(3)})`;
    }
    const distStarts = [0.24, 0.48, 0.66];
    for (let i = 0; i < n.distances.length; i++) {
      const at = distStarts[i] ?? 0.24 + i * 0.2;
      const t = easeBack(part(p, at, at + 0.14));
      n.distances[i].style.opacity = String(part(p, at, at + 0.08));
      n.distances[i].style.transform = `scale(${Math.max(0, t).toFixed(3)})`;
    }

    // 4. Synchronized 3 turn-by-turn direction cards illuminate one by one
    const stepStarts = [0.16, 0.42, 0.64];
    for (let i = 0; i < n.steps.length; i++) {
      const at = stepStarts[i] ?? 0.16 + i * 0.24;
      const t = easeOut(part(p, at, at + 0.18));
      n.steps[i].style.opacity = String(mix(0.28, 1, t).toFixed(3));
      n.steps[i].style.transform = `translate3d(0, ${((1 - t) * 16).toFixed(1)}px, 0)`;
      const reached = p >= at + 0.08;
      if (n.steps[i].hasAttribute("data-reached") !== reached) {
        n.steps[i].toggleAttribute("data-reached", reached);
      }
      if (n.bars[i]) {
        n.bars[i].style.transform = `scaleX(${part(p, at, (stepStarts[i + 1] ?? 0.86)).toFixed(3)})`;
      }
    }

    // 5. Destination arrival bloom at the Bride's Residence
    if (n.venueHalo) {
      const haloT = easeOut(part(p, 0.72, 0.92));
      n.venueHalo.style.opacity = String(haloT.toFixed(3));
      n.venueHalo.style.transform = `scale(${mix(0.2, 1, haloT).toFixed(3)})`;
    }
    if (n.venuePin) {
      const pinT = easeBack(part(p, 0.74, 0.92));
      n.venuePin.style.opacity = String(part(p, 0.74, 0.82));
      n.venuePin.style.transform = `translateY(${((1 - Math.min(1, pinT)) * -22).toFixed(1)}px) scale(${Math.max(0, pinT).toFixed(3)})`;
    }
    if (n.venueBanner) {
      const banT = easeBack(part(p, 0.78, 0.96));
      n.venueBanner.style.opacity = String(part(p, 0.78, 0.86));
      n.venueBanner.style.transform = `scale(${Math.max(0, banT).toFixed(3)})`;
    }
  });

  return (
    <section
      id="venue"
      className="relative border-t border-[#212739]/10"
      aria-labelledby="venue-title"
    >
      {/* Pinned Map Folio & Scroll-Drawn Direction Journey (header stays visible throughout) */}
      <div ref={trackRef} className="venue-track" data-pinned={pinned}>
        <div className="stage venue-stage">
          <div className="venue-stage-inner mx-auto w-full max-w-[920px]">
            <div className="text-center mb-3 sm:mb-4">
              <p className="font-ceremonial text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#8C661C]">
                Siem Reap · Kingdom of Cambodia
              </p>
              <h2 id="venue-title" className="mt-1 khmer-display text-xl sm:text-3xl text-[#212739] !py-0.5">
                <Words lang={lang} text={isKm ? "ទីតាំងប្រារព្ធពិធី" : "Ceremony Venue"} />
              </h2>
              <p className="mt-0.5 text-xs sm:text-sm font-medium text-[#212739]/82 khmer-body !leading-snug">
                {isKm ? `${venue.titleKm} · ${venue.regionKm}` : `${venue.titleEn} · ${venue.regionEn}`}
              </p>
            </div>

            <div className="venue-folio cotton-card-stock w-full border border-[#B88E37]/60 p-2.5 sm:p-4 shadow-[0_28px_60px_-26px_rgba(33,39,57,0.38)]">
              <div className="venue-grid">
                <div className="venue-map-frame bg-[#FFF9EA] border border-[#C79A3F]/60 overflow-hidden">
                  <MapIllustration lang={lang} />
                </div>

                <div className="venue-steps-col flex flex-col justify-between gap-2 sm:gap-3">
                  <ol className="grid grid-cols-1 gap-1.5 sm:gap-2.5 text-left">
                    {steps.map((step, idx) => (
                      <li
                        key={idx}
                        className="venue-step-card flex items-start gap-2.5 bg-[#FFFDF6]/92 border border-[#C79A3F]/38 px-3 py-1.5 sm:px-3.5 sm:py-2.5"
                      >
                        <span className="venue-step-num mt-0.5 flex h-5 w-5 sm:h-6 sm:w-6 shrink-0 items-center justify-center rounded-full bg-[#212739] text-[11px] font-semibold text-[#FDFED2]">
                          {isKm ? toKhmerDigits(idx + 1) : idx + 1}
                        </span>
                        <span className="text-[11px] sm:text-[13px] leading-snug sm:leading-relaxed text-[#212739]/90 khmer-body">
                          {step}
                        </span>
                      </li>
                    ))}
                  </ol>

                  {pinned && (
                    <div className="venue-dots" aria-hidden="true">
                      {steps.map((_, idx) => (
                        <span key={idx}><i /></span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
