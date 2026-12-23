"use client";

import { useEffect, type MouseEvent } from "react";
import Lenis from "lenis";

// Handle the link once. Otherwise the browser jumps to the fragment before
// the first animation frame, then snaps back to the top of the letter.
export function scrollToSection(event: MouseEvent<HTMLAnchorElement>) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const { hash } = event.currentTarget;
  const target = document.getElementById(hash.slice(1));
  if (!target) return;

  const lenis = Lenis.get(document.documentElement);
  if (!lenis || lenis.prefersReducedMotion) return;

  event.preventDefault();
  if (location.hash !== hash) history.pushState(null, "", hash);
  lenis.scrollTo(target, {
    duration: Math.min(3.4, Math.max(1.1, Math.abs(target.getBoundingClientRect().top) / 620)),
    easing: (t) => (1 - Math.cos(Math.PI * t)) / 2,
    onComplete: () => target.focus({ preventScroll: true }),
  });
}

export function SmoothScrollProvider({ enabled }: { enabled: boolean }) {
  useEffect(() => {
    if (!enabled) return;

    // Keep native touch inertia at 120Hz on mobile, and crisp responsive wheel
    // smoothing on trackpad/mouse without trailing lag.
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.14,
      wheelMultiplier: 0.95,
      syncTouch: false,
      respectReducedMotion: true,
    });

    return () => lenis.destroy();
  }, [enabled]);

  return null;
}
