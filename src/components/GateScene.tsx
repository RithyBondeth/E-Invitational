"use client";

import { useLayoutEffect, useRef } from "react";
import type { Language } from "@/lib/invitation-data";
import { easeBack, easeInOut, easeOut, mix, part, setAsleep, usePinned, useScene } from "@/lib/scroll-scene";
import { ChanFlower, ChanMandala } from "./KhmerOrnaments";
import { Petals, type PetalsHandle } from "./Petals";
import { paintWords, Words } from "./Words";
import "./scenes.css";

/**
 * Two carved doors close over the letter, the seal on them breaks, and they
 * swing open on the families' welcome.
 */
export function GateScene({ lang, hidden }: { lang: Language; hidden: boolean }) {
  const track = useRef<HTMLElement>(null);
  const petals = useRef<PetalsHandle>(null);
  const showered = useRef(false);
  const pinned = usePinned();
  const isKm = lang === "km";

  // Hold the letter in place behind the doors. A letter taller than the
  // screen is held by its foot, so it can be read to the end first.
  useLayoutEffect(() => {
    const scene = track.current?.previousElementSibling as HTMLElement | null;
    const letter = scene?.querySelector<HTMLElement>(".letter");
    if (!scene || !letter || !pinned) return;
    const hold = () => { scene.style.top = Math.min(0, innerHeight - scene.offsetHeight) + "px"; };
    const size = new ResizeObserver(hold);
    size.observe(scene);
    addEventListener("resize", hold);
    scene.style.position = "sticky";
    return () => {
      size.disconnect();
      removeEventListener("resize", hold);
      scene.style.position = scene.style.top = "";
      letter.style.transform = letter.style.opacity = "";
      setAsleep(scene, false);
    };
  }, [pinned]);

  useScene(track, "pin", pinned, (p, root) => {
    const find = (name: string) => root.querySelector<HTMLElement>(name)!;
    const letter = root.previousElementSibling!.querySelector<HTMLElement>(".letter")!;

    const away = easeInOut(part(p, 0.02, 0.3));
    letter.style.transform = away
      ? `perspective(1300px) translate3d(0, ${-away * 9}vh, ${-away * 1150}px) rotateX(${away * 34}deg) rotateZ(${away * -7}deg)`
      : "";
    letter.style.opacity = String(1 - part(p, 0.24, 0.31));

    const close = easeInOut(part(p, 0.06, 0.32));
    const thud = Math.sin(part(p, 0.32, 0.37) * Math.PI) * 1.2;
    const open = easeInOut(part(p, 0.5, 0.82));
    const doors = root.querySelectorAll<HTMLElement>(".door");
    doors.forEach((door, i) => {
      const side = i ? 1 : -1;
      door.style.transform =
        `translateX(${side * ((1 - close) * 104 + thud)}%) rotateY(${side * open * 114}deg)`;
      door.style.setProperty("--shade", String(open * 0.75));
      door.style.visibility = open < 1 && close > 0 ? "visible" : "hidden";
    });

    const land = part(p, 0.29, 0.38);
    const crack = part(p, 0.44, 0.56);
    const seal = find(".gate-seal");
    seal.style.opacity = String(Math.min(part(p, 0.29, 0.32), 1 - part(crack, 0.7, 1)));
    seal.style.transform =
      `translateY(${crack ** 2 * 46}vh) scale(${mix(3.2, 1, easeOut(land))}) rotate(${mix(-50, 0, easeOut(land)) + crack * 130}deg)`;

    const light = part(p, 0.38, 0.52);
    const glow = find(".gate-light");
    glow.style.opacity = String(light * (1 - part(p, 0.62, 0.8)));
    glow.style.transform = `scaleX(${mix(0.02, 1, light ** 2) + open * 5})`;

    // Until the doors have shut, the room would cover the letter.
    find(".gate-room").style.visibility = close === 1 ? "visible" : "hidden";
    setAsleep(root.previousElementSibling!, close === 1);

    // Walk forward through two arches to the framed welcome.
    const walk = easeOut(part(p, 0.48, 0.92));
    root.querySelectorAll<HTMLElement>(".gate-arch").forEach((arch, i) => {
      const near = [2.9, 1.9][i];
      const scale = mix(near * 0.42, near, walk);
      arch.style.transform = `scale(${scale})`;
      arch.style.opacity = String(1 - part(scale, 1.12, 1.75));
    });
    find(".mandala").style.transform = `scale(${mix(0.45, 1, walk)}) rotate(${(1 - walk) * -70}deg)`;
    find(".mandala").style.opacity = String(part(p, 0.5, 0.68));

    const arrive = part(p, 0.54, 0.86);
    const card = find(".welcome-card");
    card.style.opacity = String(part(p, 0.54, 0.64));
    card.style.transform = `perspective(1400px) translateY(${(1 - easeOut(arrive)) * 12}vh) rotateX(${(1 - easeOut(arrive)) * -28}deg) scale(${mix(0.7, 1, easeBack(arrive))})`;
    const dress = easeOut(part(p, 0.64, 0.9));
    find(".welcome-arch").style.transform = `translateY(${(1 - dress) * -34}%)`;
    find(".welcome-lotus").style.transform = `translateY(${(1 - dress) * 60}%)`;
    find(".welcome-arch").style.opacity = find(".welcome-lotus").style.opacity = String(dress);
    find(".welcome-frame").style.clipPath = `inset(${(1 - easeInOut(part(p, 0.6, 0.88))) * 50}% 0)`;
    paintWords(card, part(p, 0.68, 0.97));
    root.querySelectorAll<HTMLElement>(".welcome-flowers .chan").forEach((flower, i) => {
      const t = easeBack(part(p, 0.7 + Math.abs(i - 1) * 0.05, 0.86 + Math.abs(i - 1) * 0.05));
      flower.style.transform = `rotate(${(1 - t) * 160}deg) scale(${Math.max(0, t)})`;
    });

    if (p > 0.6 && !showered.current) petals.current?.burst(innerWidth / 2, innerHeight * 0.46, 34, 50);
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
