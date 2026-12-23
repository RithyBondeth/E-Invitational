"use client";

import { useEffect, useRef } from "react";
import { paintBody, paintWings, type WingColours } from "@/lib/flying-art";
import { watchVisible } from "@/lib/scroll-scene";
import { whenIdle } from "@/lib/when-idle";

type Point = [x: number, y: number];

// Fractions of the letter: the two lotuses, the buds and the top corners.
const PERCHES: Point[][] = [
  [[0.12, 0.84], [0.06, 0.525], [0.08, 0.03], [0.21, 0.88]],
  [[0.88, 0.84], [0.94, 0.525], [0.92, 0.03], [0.79, 0.88]],
];
const ENTRANCES: Point[] = [[-0.35, 0.42], [1.35, 0.3]];
const ARRIVAL = 1500;

const COLOURS: WingColours[] = [
  { pale: "#f3ecff", body: "#b9a5e2", deep: "#6d50ab", rim: "#2b2150", eye: "#8fd0ee" },
  { pale: "#eafaff", body: "#8fcdf0", deep: "#2f78b4", rim: "#152c52", eye: "#c3a8ee" },
];

/** Two butterflies, one for each of the couple, that visit the lotuses. */
export function Butterflies({ flying }: { flying: boolean }) {
  const root = useRef<HTMLDivElement>(null);

  // The wings are detailed. Paint them one at a time while the envelope is
  // still sealed, so the letter can land without a pause.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const jobs = [...root.current!.children].flatMap((el, i) => [
      ...[...el.querySelectorAll<HTMLCanvasElement>(".wing")].map((wing) => () => paintWings(wing, COLOURS[i])),
      () => paintBody(el.querySelector<HTMLCanvasElement>(".body")!),
    ]);
    return whenIdle(jobs);
  }, []);

  useEffect(() => {
    const field = root.current!;
    if (!flying || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const flock = [...field.children].map((el, i) => ({
      el: el as HTMLElement,
      wings: [...el.querySelectorAll<HTMLElement>(".wing")],
      from: ENTRANCES[i],
      to: PERCHES[i][0],
      // The first flight crosses the page so the pair pass each other.
      bend: [[0.62, 0.1], [0.36, 0.72]][i] as Point,
      leave: performance.now() + ARRIVAL + i * 350,
      time: 3600,
      perch: 0,
      heading: i ? -90 : 90,
      previous: ENTRANCES[i],
      beat: i * 2,
    }));

    let frame = 0;
    let visible = true;
    let last = performance.now();
    const tick = (now: number) => {
      const width = field.clientWidth;
      const height = field.clientHeight;
      const step = Math.min(0.05, (now - last) / 1000);
      last = now;
      flock.forEach((fly, i) => {
        const raw = Math.min(1, Math.max(0, (now - fly.leave) / fly.time));
        const flying = raw > 0 && raw < 1;
        const t = raw < 0.5 ? 2 * raw * raw : 1 - (2 - 2 * raw) ** 2 / 2;
        const bob = Math.sin(raw * Math.PI);
        const x = (1 - t) ** 2 * fly.from[0] + 2 * t * (1 - t) * fly.bend[0] + t * t * fly.to[0]
          + bob * 0.02 * Math.sin(now / 210 + i);
        const y = (1 - t) ** 2 * fly.from[1] + 2 * t * (1 - t) * fly.bend[1] + t * t * fly.to[1]
          + bob * 0.014 * Math.sin(now / 150 + i * 2);

        if (flying) {
          const course = Math.atan2((x - fly.previous[0]) * width, (fly.previous[1] - y) * height) * 180 / Math.PI;
          const turn = ((course - fly.heading + 540) % 360) - 180;
          fly.heading += turn * Math.min(1, step * 5);
        } else {
          // Settle facing up and outwards, as if resting on the flower.
          const rest = i ? 28 : -28;
          fly.heading += ((((rest - fly.heading + 540) % 360) + 360) % 360 - 180) * Math.min(1, step * 2);
        }
        fly.previous = [x, y];
        fly.beat += step * (flying ? 21 : 2.1);
        // Degrees each wing is raised. At rest they fan slowly, then hold open.
        const raised = flying
          ? 30 + 42 * Math.sin(fly.beat)
          : 26 + 34 * Math.sin(fly.beat) ** 3;
        const lift = 1 + bob * 0.22;
        fly.el.style.transform =
          `translate3d(${(x * width).toFixed(1)}px, ${(y * height).toFixed(1)}px, 0) translate(-50%, -50%) rotate(${fly.heading.toFixed(1)}deg) scale(${lift.toFixed(3)})`;
        fly.el.style.visibility = "visible";
        fly.wings[0].style.transform = `scaleX(-1) rotateY(${-raised}deg)`;
        fly.wings[1].style.transform = `rotateY(${-raised}deg)`;

        if (raw === 1) {
          const options = PERCHES[i];
          fly.perch = (fly.perch + 1 + Math.floor(Math.random() * (options.length - 1))) % options.length;
          fly.from = fly.to;
          fly.to = options[fly.perch];
          // Swing out past the edge of the letter, away from the wording.
          fly.bend = [i ? 1.12 : -0.12, (fly.from[1] + fly.to[1]) / 2 - 0.08];
          fly.leave = now + 4200 + Math.random() * 4500;
          fly.time = 1500 + 2200 * Math.abs(fly.from[1] - fly.to[1]);
        }
      });
      frame = visible ? requestAnimationFrame(tick) : 0;
    };

    const unwatch = watchVisible(field, (seen) => {
      visible = seen;
      if (visible && !frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    return () => {
      cancelAnimationFrame(frame);
      unwatch();
    };
  }, [flying]);

  return (
    <div ref={root} className="butterflies" aria-hidden="true">
      {COLOURS.map(({ deep }) => (
        <div className="butterfly" key={deep}>
          <canvas className="wing" />
          <canvas className="wing" />
          <canvas className="body" />
        </div>
      ))}
    </div>
  );
}
