"use client";

import { useEffect, useRef } from "react";
import { MapPin } from "lucide-react";
import { INVITATION_DATA, type Language } from "@/lib/invitation-data";
import { MAP_VIEW, PLACES } from "@/lib/siem-reap-map";
import { clamp, easeBack, easeInOut, easeOut, mix, part, setAsleep, setAttr, usePinned, useScene } from "@/lib/scroll-scene";
import { Compass, MapIllustration } from "./MapIllustration";
import { Petals, type PetalsHandle } from "./Petals";
import { Words } from "./Words";

interface Place { x: number; y: number }

// Asking a path for a point lays the page out, so ask for them all just once.
const survey = (path: SVGPathElement): Place[] => {
  const length = path.getTotalLength();
  return Array.from({ length: 201 }, (_, i) => path.getPointAtLength(length * i / 200));
};
const along = (points: Place[], t: number): Place => {
  const at = clamp(t) * (points.length - 1);
  const i = Math.min(points.length - 2, Math.floor(at));
  return { x: mix(points[i].x, points[i + 1].x, at - i), y: mix(points[i].y, points[i + 1].y, at - i) };
};

export function VenueSection({ lang }: { lang: Language }) {
  const track = useRef<HTMLElement>(null);
  const petals = useRef<PetalsHandle>(null);
  const arrived = useRef(false);
  const facing = useRef(1);
  const pinned = usePinned();
  const isKm = lang === "km";
  const { venue } = INVITATION_DATA;

  // Reading sizes in the middle of a frame would lay the page out again.
  const shape = useRef(0);
  const road = useRef<Place[] | null>(null);
  const spots = useRef<{ el: Element; x: number; y: number; reach: number }[]>([]);
  useEffect(() => {
    const card = track.current!.querySelector<HTMLElement>(".map-card")!;
    const size = new ResizeObserver(() => { shape.current = card.offsetWidth / Math.max(1, card.offsetHeight); });
    size.observe(card);
    return () => size.disconnect();
  }, []);

  useScene(track, "pin", pinned, (p, root) => {
    const one = <T extends Element>(name: string) => root.querySelector<T>(name)!;
    const card = one<HTMLElement>(".map-card");
    const lift = easeOut(part(p, 0, 0.16));
    card.style.transform = `rotateX(${(1 - lift) * 58}deg) rotateZ(${(1 - lift) * -9}deg) scale(${mix(0.78, 1, lift)})`;

    const draw = (name: string, t: number) =>
      root.querySelectorAll<SVGPathElement>(`[data-draw=${name}] path`).forEach((path) => {
        path.style.strokeDasharray = "1 1";
        path.style.strokeDashoffset = String(1 - t);
        path.style.visibility = t ? "visible" : "hidden";
      });
    draw("river", easeInOut(part(p, 0.03, 0.2)));
    draw("roads", easeInOut(part(p, 0.07, 0.24)));
    root.querySelectorAll<SVGElement>(".river-light").forEach((el) => { el.style.opacity = String(part(p, 0.18, 0.24)); });
    one<SVGElement>("[data-hint]").style.opacity = String(part(p, 0.2, 0.28));

    const pop = (name: string, a: number, b: number) => {
      const t = part(p, a, b);
      one<SVGElement>(`[data-pop=${name}]`).style.transform = `scale(${mix(0.6, 1, easeOut(t))}, ${Math.max(0, easeBack(t))})`;
    };
    pop("wat", 0.12, 0.22);
    pop("balloon", 0.15, 0.25);
    pop("market", 0.18, 0.27);
    pop("house", 0.73, 0.83);
    pop("label", 0.8, 0.88);

    // The remork sets off from the Old Market.
    const trip = part(p, 0.32, 0.76);
    const t = mix(trip, easeInOut(trip), 0.35);
    const points = (road.current ??= survey(one<SVGPathElement>("[data-route]")));
    const here = along(points, t);
    const ahead = along(points, t + 0.008);
    const behind = along(points, t - 0.008);
    if (Math.abs(ahead.x - behind.x) > 1.6) facing.current = Math.sign(ahead.x - behind.x);
    const parked = part(p, 0.74, 0.8);
    draw("route", t);
    const cab = one<SVGElement>("[data-remork]");
    setAttr(cab, "transform",
      `translate(${here.x - parked * 34} ${here.y + parked * 9}) scale(${0.86 * facing.current * part(p, 0.24, 0.3)} ${0.86 * part(p, 0.24, 0.3)})`);

    // Camera: the whole city, then the road, then home beneath Angkor Wat.
    const ratio = Math.max(0.4, (shape.current ||= card.offsetWidth / Math.max(1, card.offsetHeight)));
    const whole = Math.max(620, 930 * ratio);
    const near = easeInOut(part(p, 0.25, 0.36));
    const home = easeInOut(part(p, 0.74, 0.92));
    let width = mix(whole, 330, near);
    let x = mix(300, here.x + 22, near);
    let y = mix(460, here.y - 10, near);
    width = mix(width, Math.max(410, 520 * ratio), home);
    x = mix(x, PLACES.venue.x - 6, home);
    y = mix(y, 306, home);
    // The view box is fitted with "slice", so undo that before applying ours.
    const shown = Math.min(MAP_VIEW.width, MAP_VIEW.height * ratio);
    const zoom = shown / width;
    setAttr(one("[data-camera]"), "transform",
      `translate(${MAP_VIEW.width / 2} ${MAP_VIEW.height / 2}) scale(${zoom}) translate(${-x} ${-y})`);
    // Leave out whatever the camera cannot see.
    if (!spots.current.length) {
      spots.current = [...root.querySelectorAll<SVGElement>("[data-spot]")].map((el) => {
        const [x, y, reach] = el.dataset.spot!.split(" ").map(Number);
        return { el, x, y, reach };
      });
    }
    for (const spot of spots.current) {
      setAsleep(spot.el, Math.abs(spot.x - x) > width / 2 + spot.reach || Math.abs(spot.y - y) > width / ratio / 2 + spot.reach);
    }
    const label = Math.pow(1 / zoom, 0.8);
    root.querySelectorAll<SVGElement>("[data-label]").forEach((el) => {
      setAttr(el, "transform", `translate(${el.dataset.label}) scale(${label})`);
      if (!el.classList.contains("map-label-strong")) el.style.opacity = String(part(p, 0.2, 0.27) * (el.dataset.far ? 1 - home : 1));
    });

    const drop = part(p, 0.82, 0.92);
    const pin = one<SVGElement>("[data-pin]");
    pin.style.opacity = String(part(drop, 0, 0.15));
    pin.style.transform = `translateY(${-(1 - easeBack(drop)) * 190}px)`;
    root.querySelectorAll<SVGElement>(".venue-ring").forEach((el) => { el.style.visibility = drop === 1 ? "visible" : "hidden"; });
    if (drop > 0.9 && !arrived.current) {
      const box = card.getBoundingClientRect();
      petals.current?.burst(box.left + box.width / 2, box.top + box.height * 0.62, 26, 40);
    }
    arrived.current = drop > 0.9;
  }, lang);

  return (
    <section id="venue" ref={track} className="venue-track" data-pinned={pinned} aria-labelledby="venue-title">
      <div className="stage">
        <div className="venue-layout">
          <div className="venue-words">
            <p className="font-ceremonial text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-[#8C661C]">
              Siem Reap · Kingdom of Cambodia
            </p>
            <h2 id="venue-title" className="khmer-display text-2xl sm:text-3xl text-[#212739]">
              <Words lang={lang} text={isKm ? "ទីតាំងប្រារព្ធពិធី" : "Ceremony Venue"} />
            </h2>
            <p className="text-base sm:text-lg font-medium text-[#212739] khmer-body">
              {isKm ? venue.titleKm : venue.titleEn}
            </p>
            <p className="venue-region text-sm text-[#212739]/75 khmer-body">
              {isKm ? venue.regionKm : venue.regionEn}
            </p>
          </div>
          <div className="map-stand">
            <div className="map-card">
              <MapIllustration lang={lang} />
              <Compass />
              <a className="map-credit" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">
                © OpenStreetMap contributors
              </a>
            </div>
          </div>
          <a
            href={venue.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="venue-button navy-editorial-btn foil-glance rounded-full px-9 py-3 text-sm font-medium"
          >
            <MapPin size={17} strokeWidth={1.6} aria-hidden="true" />
            <span className={isKm ? "khmer-body" : "font-ceremonial tracking-[0.08em]"}>
              {isKm ? "បើកផែនទី Google Maps" : "Open in Google Maps"}
            </span>
          </a>
        </div>
        <Petals ref={petals} ambient={false} />
      </div>
    </section>
  );
}
