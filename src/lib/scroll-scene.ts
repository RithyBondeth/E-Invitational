"use client";

import { useEffect, useLayoutEffect, useRef, useSyncExternalStore, type RefObject } from "react";

function useMedia(query: string) {
  return useSyncExternalStore(
    (notify) => {
      const media = matchMedia(query);
      media.addEventListener("change", notify);
      return () => media.removeEventListener("change", notify);
    },
    () => matchMedia(query).matches,
    () => false,
  );
}

const MOTION = "(prefers-reduced-motion: no-preference)";

/** Motion is welcome on this device. */
export const useMotionAllowed = () => useMedia(MOTION);

/** There is also room for a scene that holds still while the reader scrolls. */
export const usePinned = () => useMedia(`${MOTION} and (min-height: 540px)`);

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Progress through part of a scene, from 0 at `a` to 1 at `b`. */
export const part = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const easeOut = (t: number) => 1 - (1 - t) ** 3;
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
export const easeBack = (t: number) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;

type Mode =
  /** While the track's `.stage` is held in place. */
  | "pin"
  /** From entering at the foot of the screen to just below the middle. */
  | "reveal"
  /** From entering at the foot of the screen to leaving at the top. */
  | "pass";

/**
 * Plays `render` against the scroll position. The position is eased, so a
 * wheel or trackpad never makes a scene jump, and off-screen scenes sleep.
 */
export function useScene<T extends HTMLElement>(
  track: RefObject<T | null>,
  mode: Mode,
  active: boolean,
  render: (p: number, track: T) => void,
  redraw?: unknown,
) {
  const latest = useRef(render);
  const value = useRef<number | null>(null);
  latest.current = render;

  // New wording replaces nodes, so paint the current moment again.
  useLayoutEffect(() => {
    if (active && track.current && value.current !== null) latest.current(value.current, track.current);
  }, [redraw, active, track]);

  useEffect(() => {
    const el = track.current;
    if (!active || !el) return;
    let frame = 0;
    let last = 0;

    const target = () => {
      const box = el.getBoundingClientRect();
      const screen = innerHeight;
      if (mode === "pin") {
        const stage = el.querySelector<HTMLElement>(":scope > .stage")!;
        return clamp(-box.top / Math.max(1, box.height - stage.offsetHeight));
      }
      if (mode === "pass") return clamp((screen - box.top) / (screen + box.height));
      return clamp((screen - box.top) / (screen * 0.52));
    };

    const tick = (now: number) => {
      const goal = target();
      const step = Math.min(0.05, (now - last) / 1000);
      last = now;
      const from = value.current ?? goal;
      const next = from + (goal - from) * (1 - Math.exp(-step * 13));
      const done = Math.abs(goal - next) < 0.0004;
      value.current = done ? goal : next;
      latest.current(value.current, el);
      frame = done ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (frame) return;
      last = performance.now() - 16;
      frame = requestAnimationFrame(tick);
    };

    value.current = target();
    latest.current(value.current, el);
    addEventListener("scroll", wake, { passive: true });
    addEventListener("resize", wake);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", wake);
      removeEventListener("resize", wake);
      value.current = null;
    };
  }, [active, mode, track]);
}
