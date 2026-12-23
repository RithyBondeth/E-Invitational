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
  stage: HTMLElement | null;
  mode: Mode;
  moving: boolean;
  value: number | null;
  valid: boolean;
  start: number;
  span: number;
  paint: (p: number) => void;
}

// Every scene shares one clock and cached document geometry.
// During scrolling, progress is pure arithmetic on `window.scrollY` with zero
// `getBoundingClientRect()` or `offsetHeight` layout reads.
const scenes = new Set<Scene>();
let frame = 0;
let idleTimer = 0;
let docObserver: ResizeObserver | null = null;
let layoutDirty = true;

function measureAll() {
  layoutDirty = false;
  const y = window.scrollY;
  const screen = window.innerHeight;
  for (const scene of scenes) {
    const box = scene.el.getBoundingClientRect();
    if (!box.width || !box.height) {
      scene.valid = false;
      continue;
    }
    scene.valid = true;
    const docTop = y + box.top;
    if (scene.mode === "pin") {
      const stageHeight = scene.stage ? scene.stage.offsetHeight : screen;
      scene.start = docTop;
      scene.span = Math.max(1, box.height - stageHeight);
    } else {
      scene.start = docTop - screen;
      scene.span = Math.max(1, screen * 0.52);
    }
  }
}

function clearMoving() {
  idleTimer = 0;
  for (const scene of scenes) {
    if (scene.moving) {
      scene.moving = false;
      scene.el.toggleAttribute("data-moving", false);
    }
  }
}

function tick() {
  frame = 0;
  if (layoutDirty) measureAll();
  const y = window.scrollY;
  const changed: Scene[] = [];

  for (const scene of scenes) {
    if (!scene.valid) continue;
    const next = clamp((y - scene.start) / scene.span);
    if (scene.value === null || Math.abs(next - scene.value) > 0.00025 || ((next === 0 || next === 1) && next !== scene.value)) {
      scene.value = next;
      changed.push(scene);
      if (!scene.moving) {
        scene.moving = true;
        scene.el.toggleAttribute("data-moving", true);
      }
    }
  }

  for (const scene of changed) scene.paint(scene.value!);

  if (changed.length) {
    if (idleTimer) window.clearTimeout(idleTimer);
    idleTimer = window.setTimeout(clearMoving, 140);
  }
}

/** Re-measure layout and paint scenes that have just joined the page. */
export function settleScenes() {
  measureAll();
  const y = window.scrollY;
  for (const scene of scenes) {
    if (!scene.valid) continue;
    const next = clamp((y - scene.start) / scene.span);
    if (scene.value === null || next !== scene.value) {
      scene.value = next;
      scene.paint(next);
    }
  }
}

function wake() {
  if (!frame) frame = requestAnimationFrame(tick);
}

function invalidateAndWake() {
  layoutDirty = true;
  wake();
}

function join(scene: Scene) {
  if (!scenes.size) {
    addEventListener("scroll", wake, { passive: true });
    addEventListener("resize", invalidateAndWake, { passive: true });
    if (typeof ResizeObserver !== "undefined") {
      docObserver = new ResizeObserver(() => {
        layoutDirty = true;
        wake();
      });
      docObserver.observe(document.documentElement);
    }
  }
  scenes.add(scene);
  layoutDirty = true;
  return () => {
    scenes.delete(scene);
    if (scenes.size) return;
    removeEventListener("scroll", wake);
    removeEventListener("resize", invalidateAndWake);
    docObserver?.disconnect();
    docObserver = null;
    if (idleTimer) {
      window.clearTimeout(idleTimer);
      idleTimer = 0;
    }
    cancelAnimationFrame(frame);
    frame = 0;
  };
}

/**
 * Synchronizes `render` 1:1 with scroll progress using cached layout bounds
 * so there is zero double-lerp lag and zero per-frame layout thrashing.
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
    const stage = mode === "pin" ? el.querySelector<HTMLElement>(":scope > .stage") : null;
    const box = el.getBoundingClientRect();
    const screen = window.innerHeight;
    const y = window.scrollY;
    const valid = box.width > 0 && box.height > 0;
    const start = mode === "pin" ? y + box.top : y + box.top - screen;
    const span = mode === "pin"
      ? Math.max(1, box.height - (stage ? stage.offsetHeight : screen))
      : Math.max(1, screen * 0.52);
    const initial = valid ? clamp((y - start) / span) : null;

    const own: Scene = {
      el,
      stage,
      mode,
      moving: false,
      value: initial,
      valid,
      start,
      span,
      paint: (p) => latest.current(p, el),
    };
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

/** Set a custom property only when it changes. */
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
  const section = el.closest("[data-phase]") ?? el.closest("[data-asleep]")?.parentElement ?? null;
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
