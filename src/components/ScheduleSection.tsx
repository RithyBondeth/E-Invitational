"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { INVITATION_DATA, type Language, type ScheduleMilestone } from "@/lib/invitation-data";
import { easeInOut, mix, part, setAsleep, setAttr, usePinned, useScene } from "@/lib/scroll-scene";
import { EventArt, Foreground, Horizon, SkyCloud } from "./MorningArt";
import { ScrollReveal } from "./ScrollReveal";
import { Words } from "./Words";

const HOURS = [7.5, 8 + 2 / 60, 11];

function Clock({ hour }: { hour: number }) {
  return (
    <svg className="clock" viewBox="-50 -50 100 100" aria-hidden="true">
      <circle r="47" fill="#fffaf0" stroke="#b88e37" strokeWidth="2.4" /><circle r="42.5" fill="none" stroke="#b88e37" strokeWidth=".8" />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 30})`} d={i % 3 ? "M0 -40V-36" : "M0 -40L2.4 -35L0 -30L-2.4 -35Z"} stroke="#8c661c" strokeWidth="1.4" fill="#8c661c" />
      ))}
      <path className="hand-hour" transform={`rotate(${hour * 30})`} d="M0 6V-20M0 -25L3 -18H-3Z" stroke="#212739" strokeWidth="3.2" strokeLinecap="round" fill="#212739" />
      <path className="hand-minute" transform={`rotate(${hour * 360})`} d="M0 8V-33" stroke="#212739" strokeWidth="1.9" strokeLinecap="round" />
      <circle r="3.6" fill="#b88e37" />
    </svg>
  );
}

function EventCard({ item, index, lang }: { item: ScheduleMilestone; index: number; lang: Language }) {
  const isKm = lang === "km";
  const [time, period] = item.timeEn.split(" ");
  return (
    <div className="event-card cotton-card-stock">
      <div className="event-time">
        <Clock hour={HOURS[index]} />
        <div>
          <p className="font-serif text-4xl sm:text-5xl leading-none text-[#80590f]">
            {time} <span className="font-ceremonial text-xs tracking-widest">{period}</span>
          </p>
          <p className="mt-1 text-sm text-[#212739]/80 khmer-body">
            {item.timeKm}
            {item.auspicious && <span className="auspicious">{isKm ? "វេលាមង្គល" : "Auspicious Hour"}</span>}
          </p>
        </div>
      </div>
      <h3 className="mt-3 khmer-body text-lg sm:text-xl font-semibold text-[#212739]">{isKm ? item.titleKm : item.titleEn}</h3>
      <p className={isKm ? "font-serif text-lg italic text-[#80590f]" : "khmer-body text-base text-[#80590f]"}>
        {isKm ? item.titleEn : item.titleKm}
      </p>
      <p className="mt-1.5 text-sm sm:text-base text-[#212739]/80 khmer-body">{isKm ? item.subtitleKm : item.subtitleEn}</p>
    </div>
  );
}

interface MorningNodes {
  landNear: HTMLElement;
  landFar: HTMLElement;
  landFront: HTMLElement;
  skyMorning: HTMLElement;
  skyNoon: HTMLElement;
  groundDay: HTMLElement;
  farDay: HTMLElement;
  sun: HTMLElement;
  clouds: SVGElement[];
  cards: { el: HTMLElement; hour: Element; minute: Element }[];
  legs: { el: HTMLElement; art: SVGElement }[];
  dots: HTMLElement[];
}

/** One morning, from sunrise to the banquet, travelled sideways. */
export function ScheduleSection({ lang }: { lang: Language }) {
  const track = useRef<HTMLDivElement>(null);
  const nodes = useRef<MorningNodes | null>(null);
  const pinned = usePinned();
  const isKm = lang === "km";

  // Cache DOM references once so scroll frames perform zero DOM selector queries.
  useLayoutEffect(() => {
    const root = track.current;
    if (!pinned || !root) {
      nodes.current = null;
      return;
    }
    nodes.current = {
      landNear: root.querySelector<HTMLElement>(".land-near")!,
      landFar: root.querySelector<HTMLElement>(".land-far")!,
      landFront: root.querySelector<HTMLElement>(".land-front")!,
      skyMorning: root.querySelector<HTMLElement>(".sky-morning")!,
      skyNoon: root.querySelector<HTMLElement>(".sky-noon")!,
      groundDay: root.querySelector<HTMLElement>(".ground-day")!,
      farDay: root.querySelector<HTMLElement>(".far-day")!,
      sun: root.querySelector<HTMLElement>(".sun")!,
      clouds: [...root.querySelectorAll<SVGElement>(".sky-cloud")],
      cards: [...root.querySelectorAll<HTMLElement>(".event-turn")].map((el) => ({
        el,
        hour: el.querySelector(".hand-hour")!,
        minute: el.querySelector(".hand-minute")!,
      })),
      legs: [...root.querySelectorAll<HTMLElement>(".leg")].map((el) => ({
        el,
        art: el.firstElementChild as SVGElement,
      })),
      dots: [...root.querySelectorAll<HTMLElement>(".leg-dots i")],
    };
  }, [pinned]);

  // The land is wide enough for any screen. Draw only the stretch in view.
  useEffect(() => {
    if (!pinned || !track.current) return;
    const watcher = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) setAsleep(target, !isIntersecting);
    });
    track.current.querySelectorAll(".land-front > svg, .land-far svg").forEach((pond) => watcher.observe(pond));
    return () => watcher.disconnect();
  }, [pinned]);

  useScene(track, "pin", pinned, (p) => {
    const n = nodes.current;
    if (!n) return;

    const first = easeInOut(part(p, 0.2, 0.42));
    const second = easeInOut(part(p, 0.6, 0.82));
    const leg = first + second; // 0 arrival, 1 procession, 2 banquet
    const hour = mix(mix(HOURS[0], HOURS[1], first), HOURS[2], second);

    n.landNear.style.transform = `translate3d(${(-leg / 3) * 100}%, 0, 0)`;
    n.landFar.style.transform = `translate3d(${-leg * 16 - p * 4}%, 0, 0)`;
    n.landFront.style.transform = `translate3d(${-leg * 26 - p * 6}%, 0, 0)`;
    n.skyMorning.style.opacity = String(first);
    n.skyNoon.style.opacity = String(second);
    n.groundDay.style.opacity = String(Math.min(1, 0.35 + leg * 0.45));
    n.farDay.style.opacity = String(leg / 2);

    const arc = mix(0.1, 0.62, p) * Math.PI;
    n.sun.style.transform = `translate3d(${mix(4, 82, p)}vw, ${mix(66, 7, Math.sin(arc))}vh, 0)`;
    for (let i = 0; i < n.clouds.length; i++) {
      n.clouds[i].style.transform = `translate3d(${(0.5 - p) * (34 + i * 26)}vw, 0, 0)`;
    }

    for (let i = 0; i < n.cards.length; i++) {
      const card = n.cards[i];
      const angle = (i - leg) * 180;
      const facing = Math.abs(angle) < 90;
      card.el.style.visibility = facing ? "visible" : "hidden";
      if (!facing) continue;
      card.el.style.transform =
        `translateZ(-60px) rotateY(${angle}deg) translateZ(60px) scale(${1 - Math.min(0.14, Math.abs(angle) / 600)})`;
      setAttr(card.hour, "transform", `rotate(${hour * 30})`);
      setAttr(card.minute, "transform", `rotate(${hour * 360})`);
    }
    for (let i = 0; i < n.legs.length; i++) {
      const scene = n.legs[i];
      const near = 1 - Math.min(1, Math.abs(i - leg));
      setAsleep(scene.el, !near);
      scene.art.style.transform = `translate3d(0, ${(1 - near) * 16}%, 0) scale(${mix(0.8, 1, near)})`;
      scene.art.style.opacity = String(part(near, 0.04, 0.4));
    }
    for (let i = 0; i < n.dots.length; i++) {
      n.dots[i].style.transform = `scaleX(${part(p, i / 3, (i + 1) / 3)})`;
    }
  }, lang);

  return (
    <section id="schedule" aria-labelledby="schedule-title">
      <div className="px-6 pt-24 pb-14 sm:pt-32 text-center">
        <ScrollReveal>
          <p className="font-ceremonial text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-[#8C661C]">Order of the Ceremony</p>
        </ScrollReveal>
        <h2 id="schedule-title" className="mt-2 khmer-display text-2xl sm:text-3xl text-[#212739]">
          <Words lang={lang} text={isKm ? "កម្មវិធីសិរីមង្គលពិធីភ្ជាប់ពាក្យ" : "Ceremony Program"} />
        </h2>
        <p className="mt-1 text-sm text-[#212739]/75 khmer-body">
          {isKm ? "ថ្ងៃអាទិត្យ ទី១០ ខែមករា ឆ្នាំ២០២៧ · កម្មវិធីពេលព្រឹក" : "Sunday, 10 January 2027 · Morning Ceremony"}
        </p>
      </div>

      <div ref={track} className="morning-track" data-pinned={pinned}>
        {pinned ? (
          <div className="stage morning">
            <div className="sky sky-dawn" /><div className="sky sky-morning" /><div className="sky sky-noon" />
            <div className="sun" aria-hidden="true" />
            <SkyCloud /><SkyCloud /><SkyCloud />
            <div className="land-far" aria-hidden="true">
              <div className="far-dusk"><Horizon /><Horizon /></div>
              <div className="far-day"><Horizon /><Horizon /></div>
            </div>
            <div className="land-ground" aria-hidden="true"><div className="ground-day" /></div>
            <div className="land-near" aria-hidden="true">
              {INVITATION_DATA.schedule.map((item) => <div key={item.id} className="leg"><EventArt scene={item.icon} /></div>)}
            </div>
            <div className="land-front" aria-hidden="true">{[0, 5, -4, 3, -2, 4, 1].map((shift) => <Foreground key={shift} shift={shift} />)}</div>
            <ol className="event-cards">
              {INVITATION_DATA.schedule.map((item, i) => (
                <li key={item.id} className="event-turn"><EventCard item={item} index={i} lang={lang} /></li>
              ))}
            </ol>
            <div className="leg-dots" aria-hidden="true">{HOURS.map((hour) => <span key={hour}><i /></span>)}</div>
          </div>
        ) : (
          <ol className="event-list">
            {INVITATION_DATA.schedule.map((item, i) => (
              <li key={item.id}>
                <ScrollReveal><EventCard item={item} index={i} lang={lang} /><EventArt scene={item.icon} /></ScrollReveal>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
