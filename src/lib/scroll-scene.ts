"use client";

import { useLayoutEffect, useRef, useSyncExternalStore, type RefObject } from "react";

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
  | "reveal";

interface Scene {
  el: HTMLElement;
  /** When it last changed, while it is marked as moving. */
  stirred: number;
  value: number | null;
  /** Null while the scene is not part of the page yet. */
  measure: () => number | null;
  paint: (p: number) => void;
}

// Every scene shares one clock. All of them are measured first and painted
// afterwards, so the browser lays the page out once per frame and not once
// per scene. A scene whose moment has not changed is left alone.
const scenes = new Set<Scene>();
let frame = 0;
let last = 0;

function tick(now: number) {
  const ease = 1 - Math.exp(-Math.min(0.05, (now - last) / 1000) * 13);
  last = now;
  let moving = false;
  const changed: Scene[] = [];
  for (const scene of scenes) {
    const goal = scene.measure();
    if (goal === null) continue;
    const from = scene.value ?? goal;
    let next = from + (goal - from) * ease;
    if (Math.abs(goal - next) < 0.0004) next = goal;
    else moving = true;
    if (next !== scene.value) {
      scene.value = next;
      changed.push(scene);
      if (!scene.stirred) scene.el.toggleAttribute("data-moving", true);
      scene.stirred = now;
    } else if (scene.stirred) {
      // Wait a little, so a slow scroll does not switch it on and off.
      if (now - scene.stirred < 180) moving = true;
      else {
        scene.stirred = 0;
        scene.el.toggleAttribute("data-moving", false);
      }
    }
  }
  for (const scene of changed) scene.paint(scene.value!);
  frame = moving ? requestAnimationFrame(tick) : 0;
}

/** Paint scenes that have just joined the page, before the browser draws. */
export function settleScenes() {
  for (const scene of scenes) {
    if (scene.value !== null) continue;
    scene.value = scene.measure();
    if (scene.value !== null) scene.paint(scene.value);
  }
}

function wake() {
  if (frame) return;
  last = performance.now() - 16;
  frame = requestAnimationFrame(tick);
}

function join(scene: Scene) {
  if (!scenes.size) {
    addEventListener("scroll", wake, { passive: true });
    addEventListener("resize", wake);
  }
  scenes.add(scene);
  return () => {
    scenes.delete(scene);
    if (scenes.size) return;
    removeEventListener("scroll", wake);
    removeEventListener("resize", wake);
    cancelAnimationFrame(frame);
    frame = 0;
  };
}

/**
 * Plays `render` against the scroll position. The position is eased, so a
 * wheel or trackpad never makes a scene jump, and scenes at rest sleep.
 */
export function useScene<T extends HTMLElement>(
  track: RefObject<T | null>,
  mode: Mode,
  active: boolean,
  render: (p: number, track: T) => void,
  redraw?: unknown,
) {
  const latest = useRef(render);
  const scene = useRef<Scene | null>(null);
  latest.current = render;

  // New wording replaces nodes, so paint the current moment again.
  useLayoutEffect(() => {
    if (scene.current?.value != null) scene.current.paint(scene.current.value);
  }, [redraw]);

  // Set the first moment before the browser draws, so nothing flashes.
  useLayoutEffect(() => {
    const el = track.current;
    if (!active || !el) return;
    const stage = el.querySelector<HTMLElement>(":scope > .stage");
    const measure = () => {
      const box = el.getBoundingClientRect();
      const screen = innerHeight;
      if (!box.width) return null;
      if (mode === "pin") return clamp(-box.top / Math.max(1, box.height - stage!.offsetHeight));
      return clamp((screen - box.top) / (screen * 0.52));
    };
    const own: Scene = { el, stirred: 0, value: measure(), measure, paint: (p) => latest.current(p, el) };
    scene.current = own;
    if (own.value !== null) own.paint(own.value);
    const leave = join(own);
    return () => {
      leave();
      el.removeAttribute("data-moving");
      scene.current = null;
    };
  }, [active, mode, track]);
}

const values = new WeakMap<Element, Record<string, string>>();

/** Set a custom property only when it changes. Everything inside restyles. */
export function setVar(el: HTMLElement | SVGElement, name: string, value: string | number) {
  const text = String(value);
  let known = values.get(el);
  if (!known) values.set(el, (known = {}));
  if (known[name] === text) return;
  known[name] = text;
  el.style.setProperty(name, text);
}

/** Set an attribute only when it changes. Even an equal value costs a restyle. */
export function setAttr(el: Element, name: string, value: string) {
  if (el.getAttribute(name) !== value) el.setAttribute(name, value);
}

/** Hold the decorations inside an element still while nobody can see them. */
export function setAsleep(el: Element, asleep: boolean) {
  if (el.hasAttribute("data-asleep") !== asleep) el.toggleAttribute("data-asleep", asleep);
}

/**
 * Reports whether an element can be seen: on screen, and not inside a section
 * that is asleep behind another one.
 */
export function watchVisible(el: Element, notify: (visible: boolean) => void) {
  const section = el.closest("[data-phase]");
  let onScreen = false;
  let known: boolean | null = null;
  const report = () => {
    const visible = onScreen && !section?.hasAttribute("data-asleep");
    if (visible !== known) notify((known = visible));
  };
  const screen = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    report();
  });
  screen.observe(el);
  const sleep = new MutationObserver(report);
  if (section) sleep.observe(section, { attributeFilter: ["data-asleep"] });
  return () => {
    screen.disconnect();
    sleep.disconnect();
  };
}
