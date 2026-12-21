"use client";

import { useEffect, type MouseEvent } from "react";
import Lenis from "lenis";

// Handle the link once. Otherwise the browser jumps to the fragment before
// the first animation frame, then snaps back to the top of the letter.
export function scrollToSection(event: MouseEvent<HTMLAnchorElement>) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const { hash } = event.currentTarget;
  const target = document.getElementById(hash.slice(1));
  const lenis = Lenis.get(document.documentElement);
  if (!target || !lenis || lenis.prefersReducedMotion) return;

  event.preventDefault();
  if (location.hash !== hash) history.pushState(null, "", hash);
  lenis.scrollTo(target, {
    // Long journeys play the scenes on the way, so give them time.
    duration: Math.min(5, Math.max(1.25, Math.abs(target.getBoundingClientRect().top) / 520)),
    easing: (t) => (1 - Math.cos(Math.PI * t)) / 2,
    onComplete: () => target.focus({ preventScroll: true }),
  });
}

export function SmoothScrollProvider({ enabled }: { enabled: boolean }) {
  useEffect(() => {
    if (!enabled) return;

    // Keep platform touch inertia. Only the link to the next page uses a
    // timed curve so the wheel always responds to a change of direction.
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.105,
      syncTouch: false,
      respectReducedMotion: true,
    });

    return () => lenis.destroy();
  }, [enabled]);

  return null;
}
