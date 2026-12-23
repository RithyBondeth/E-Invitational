"use client";

import { useLayoutEffect, useRef } from "react";
import type { Language } from "@/lib/invitation-data";
import { easeBack, easeInOut, easeOut, mix, part, setAsleep, usePinned, useScene } from "@/lib/scroll-scene";
import { ChanFlower, ChanMandala } from "./KhmerOrnaments";
import { Petals, type PetalsHandle } from "./Petals";
import { paintWords, Words } from "./Words";
import "./scenes.css";

interface GateNodes {
  heroScene: HTMLElement;
  letter: HTMLElement;
  doors: HTMLElement[];
  seal: HTMLElement;
  glow: HTMLElement;
  room: HTMLElement;
  arches: HTMLElement[];
  mandala: HTMLElement;
  card: HTMLElement;
  welcomeArch: HTMLElement;
  welcomeLotus: HTMLElement;
  welcomeFrame: HTMLElement;
  flowers: HTMLElement[];
}

/**
 * Two carved doors close over the letter, the seal on them breaks, and they
 * swing open on the families' welcome.
 */
export function GateScene({ lang, hidden }: { lang: Language; hidden: boolean }) {
  const track = useRef<HTMLElement>(null);
  const nodes = useRef<GateNodes | null>(null);
  const petals = useRef<PetalsHandle>(null);
  const showered = useRef(false);
  const pinned = usePinned();
  const isKm = lang === "km";

  // Cache every animated node once so scrolling performs zero DOM queries.
  useLayoutEffect(() => {
    const root = track.current;
    const heroScene = root?.previousElementSibling as HTMLElement | null;
    const letter = heroScene?.querySelector<HTMLElement>(".letter") ?? null;
    if (!root || !heroScene || !letter) return;

    nodes.current = {
      heroScene,
      letter,
      doors: [...root.querySelectorAll<HTMLElement>(".door")],
      seal: root.querySelector<HTMLElement>(".gate-seal")!,
      glow: root.querySelector<HTMLElement>(".gate-light")!,
      room: root.querySelector<HTMLElement>(".gate-room")!,
      arches: [...root.querySelectorAll<HTMLElement>(".gate-arch")],
      mandala: root.querySelector<HTMLElement>(".mandala")!,
      card: root.querySelector<HTMLElement>(".welcome-card")!,
      welcomeArch: root.querySelector<HTMLElement>(".welcome-arch")!,
      welcomeLotus: root.querySelector<HTMLElement>(".welcome-lotus")!,
      welcomeFrame: root.querySelector<HTMLElement>(".welcome-frame")!,
      flowers: [...root.querySelectorAll<HTMLElement>(".welcome-flowers .chan")],
    };

    if (!pinned) return;
    const hold = () => {
      heroScene.style.top = Math.min(0, innerHeight - heroScene.offsetHeight) + "px";
    };
    const size = new ResizeObserver(hold);
    size.observe(heroScene);
    addEventListener("resize", hold, { passive: true });
    heroScene.style.position = "sticky";
    return () => {
      size.disconnect();
      removeEventListener("resize", hold);
      heroScene.style.position = heroScene.style.top = "";
      letter.style.transform = letter.style.opacity = "";
      setAsleep(heroScene, false);
    };
  }, [pinned]);

  useScene(track, "pin", pinned, (p) => {
    const n = nodes.current;
    if (!n) return;

    // Pause the letter's WebGL/butterfly/petal loops as soon as the doors begin closing
    // so the 3D recession and door swing get 100% of the GPU budget.
    setAsleep(n.heroScene, p > 0.03);

    const away = easeInOut(part(p, 0.02, 0.3));
    n.letter.style.transform = away
      ? `perspective(1300px) translate3d(0, ${-away * 9}vh, ${-away * 1150}px) rotateX(${away * 34}deg) rotateZ(${away * -7}deg)`
      : "";
    n.letter.style.opacity = String(1 - part(p, 0.24, 0.31));

    const close = easeInOut(part(p, 0.06, 0.32));
    const thud = Math.sin(part(p, 0.32, 0.37) * Math.PI) * 1.2;
    const open = easeInOut(part(p, 0.5, 0.82));
    for (let i = 0; i < n.doors.length; i++) {
      const door = n.doors[i];
      const side = i ? 1 : -1;
      door.style.transform =
        `translate3d(${side * ((1 - close) * 104 + thud)}%, 0, 0) rotateY(${side * open * 114}deg)`;
      door.style.setProperty("--shade", String(open * 0.75));
      door.style.visibility = open < 1 && close > 0 ? "visible" : "hidden";
    }

    const land = part(p, 0.29, 0.38);
    const crack = part(p, 0.44, 0.56);
    n.seal.style.opacity = String(Math.min(part(p, 0.29, 0.32), 1 - part(crack, 0.7, 1)));
    n.seal.style.transform =
      `translate3d(0, ${crack ** 2 * 46}vh, 0) scale(${mix(3.2, 1, easeOut(land))}) rotate(${mix(-50, 0, easeOut(land)) + crack * 130}deg)`;

    const light = part(p, 0.38, 0.52);
    n.glow.style.opacity = String(light * (1 - part(p, 0.62, 0.8)));
    n.glow.style.transform = `scaleX(${mix(0.02, 1, light ** 2) + open * 5})`;

    // Until the doors have shut, the room would cover the letter.
    n.room.style.visibility = close === 1 ? "visible" : "hidden";

    // Walk forward through two arches to the framed welcome.
    const walk = easeOut(part(p, 0.48, 0.92));
    for (let i = 0; i < n.arches.length; i++) {
      const near = i === 0 ? 2.9 : 1.9;
      const scale = mix(near * 0.42, near, walk);
      n.arches[i].style.transform = `scale(${scale})`;
      n.arches[i].style.opacity = String(1 - part(scale, 1.12, 1.75));
    }
    n.mandala.style.transform = `scale(${mix(0.45, 1, walk)}) rotate(${(1 - walk) * -70}deg)`;
    n.mandala.style.opacity = String(part(p, 0.5, 0.68));

    const arrive = part(p, 0.54, 0.86);
    n.card.style.opacity = String(part(p, 0.54, 0.64));
    n.card.style.transform =
      `perspective(1400px) translate3d(0, ${(1 - easeOut(arrive)) * 12}vh, 0) rotateX(${(1 - easeOut(arrive)) * -28}deg) scale(${mix(0.7, 1, easeBack(arrive))})`;
    const dress = easeOut(part(p, 0.64, 0.9));
    n.welcomeArch.style.transform = `translate3d(0, ${(1 - dress) * -34}%, 0)`;
    n.welcomeLotus.style.transform = `translate3d(0, ${(1 - dress) * 60}%, 0)`;
    n.welcomeArch.style.opacity = n.welcomeLotus.style.opacity = String(dress);
    const frameProgress = easeInOut(part(p, 0.6, 0.88));
    n.welcomeFrame.style.transform = `scaleY(${frameProgress})`;
    n.welcomeFrame.style.opacity = String(frameProgress);

    paintWords(n.card, part(p, 0.68, 0.97));
    for (let i = 0; i < n.flowers.length; i++) {
      const offset = Math.abs(i - 1) * 0.05;
      const t = easeBack(part(p, 0.7 + offset, 0.86 + offset));
      n.flowers[i].style.transform = `rotate(${(1 - t) * 160}deg) scale(${Math.max(0, t)})`;
    }

    if (p > 0.6 && !showered.current) petals.current?.burst(innerWidth / 2, innerHeight * 0.46, 26, 36);
    showered.current = p > 0.6;
  }, lang);

  return (
    <section ref={track} className="gate-track" hidden={hidden} data-pinned={pinned} aria-labelledby="welcome">
      <div className="stage">
        <div className="gate-room">
          <ChanMandala />
          {[0, 1].map((i) => <div key={i} className="gate-arch" aria-hidden="true" />)}
          <div className="welcome-card">
            <div className="welcome-frame" aria-hidden="true" />
            <div className="welcome-arch" aria-hidden="true" />
            <div className="welcome-lotus" aria-hidden="true" />
            <div className="welcome-words">
              <p className="font-ceremonial text-[10px] sm:text-[11px] tracking-[0.24em] uppercase text-[#8C661C]">
                By the Blessings<br />of Both Families
              </p>
              <h2 id="welcome" className="khmer-display text-[#212739]">
                {isKm ? "សេចក្តីគោរពអញ្ជើញ" : "With Joyful Hearts"}
              </h2>
              <div className="welcome-flowers" aria-hidden="true">
                <ChanFlower tint="lavender" /><ChanFlower /><ChanFlower tint="sky" />
              </div>
              <p className="invitation-verse text-[#212739]/90 khmer-body">
                <Words driven lang={lang} text={isKm
                  ? "មានកិត្តិយសសូមគោរពអញ្ជើញ ឯកឧត្តម លោកជំទាវ លោក លោកស្រី អ្នកនាងកញ្ញា និងភ្ញៀវកិត្តិយសទាំងអស់ អញ្ជើញចូលរួមជាអធិបតី និងជាភ្ញៀវកិត្តិយស ដើម្បីប្រសិទ្ធពរជ័យ សិរីមង្គល វិបុលសុខ មហាប្រសើរ ក្នុងពិធីភ្ជាប់ពាក្យកូនប្រុស កូនស្រីរបស់យើងខ្ញុំ"
                  : "We invite you to join us in Siem Reap as we celebrate the engagement of our children and offer them our blessings."} />
              </p>
            </div>
          </div>
          <Petals ref={petals} ambient={false} />
        </div>
        <div className="gate-light" aria-hidden="true" />
        <div className="door door-left" aria-hidden="true"><span /></div>
        <div className="door door-right" aria-hidden="true"><span /></div>
        <img className="gate-seal" src="/images/monogram-seal.webp" width={170} height={170} alt="" />
      </div>
      <div id="families" tabIndex={-1} className="gate-end" />
    </section>
  );
}
