"use client";

import { useEffect, useRef } from "react";

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  tilt: number;
  vTilt: number;
  swayPhase: number;
  swaySpeed: number;
  alpha: number;
  color: string;
  stroke: string;
  kind: "petal" | "gold-fleck";
}

const SUNLIT_PETALS = [
  { fill: "194, 182, 214", stroke: "152, 136, 180" }, // #C2B6D6 Lavender
  { fill: "189, 224, 244", stroke: "130, 176, 206" }, // #BDE0F4 Sky Blue
  { fill: "226, 233, 184", stroke: "168, 179, 122" }, // #E2E9B8 Sage Green
  { fill: "212, 175, 55", stroke: "166, 126, 42" }, // Antique Gold Leaf
];

/**
 * Scroll-velocity-reactive 60fps floating Romduol petals & delicate gold-leaf flecks.
 * Scrolling breathes a gentle silk breeze across the petals before they settle back
 * into a serene sunlit drift.
 */
export function GoldenParticles({ density = 20 }: { density?: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const count = width < 640 ? Math.min(density, 14) : density;
    const items: Petal[] = Array.from({ length: count }, (_, idx) => {
      const palette = SUNLIT_PETALS[idx % SUNLIT_PETALS.length];
      const isFleck = idx % 3 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.35) * 0.24,
        vy: isFleck ? -(0.12 + Math.random() * 0.2) : 0.22 + Math.random() * 0.32,
        size: isFleck ? 1.5 + Math.random() * 1.8 : 5.5 + Math.random() * 5.8,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.012,
        tilt: Math.random() * Math.PI,
        vTilt: 0.011 + Math.random() * 0.015,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.008 + Math.random() * 0.013,
        alpha: isFleck ? 0.32 + Math.random() * 0.3 : 0.26 + Math.random() * 0.24,
        color: isFleck ? "198, 158, 70" : palette.fill,
        stroke: palette.stroke,
        kind: isFleck ? "gold-fleck" : "petal",
      };
    });

    // Track scroll velocity to impart a silky breeze to drifting petals
    let lastScrollY = window.scrollY;
    let breeze = 0;

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      breeze = Math.max(-6, Math.min(6, breeze + delta * 0.028));
    };

    let paused = document.visibilityState === "hidden";

    const render = () => {
      if (paused) return;
      ctx.clearRect(0, 0, width, height);

      // Exponentially decay scroll breeze smoothly
      breeze *= 0.93;

      for (const p of items) {
        p.swayPhase += p.swaySpeed;
        p.rotation += p.vRot + breeze * 0.004;
        p.tilt += p.vTilt;
        p.x += p.vx + Math.sin(p.swayPhase) * 0.34 + breeze * 0.12;
        p.y += p.vy - breeze * (p.kind === "petal" ? 0.28 : 0.18);

        if (p.y > height + 24) {
          p.y = -24;
          p.x = Math.random() * width;
        } else if (p.y < -24) {
          p.y = height + 24;
          p.x = Math.random() * width;
        }
        if (p.x < -24) p.x = width + 24;
        if (p.x > width + 24) p.x = -24;

        if (p.kind === "gold-fleck") {
          const twinkle = 0.45 + 0.55 * Math.sin(p.swayPhase * 1.8);
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = `rgba(${p.color}, ${p.alpha * twinkle})`;
          ctx.beginPath();
          // Tiny gilded diamond leaf fleck
          ctx.moveTo(0, -p.size * 1.4);
          ctx.lineTo(p.size * 0.85, 0);
          ctx.lineTo(0, p.size * 1.4);
          ctx.lineTo(-p.size * 0.85, 0);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        } else {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          const scaleY = 0.42 + 0.58 * Math.abs(Math.cos(p.tilt));
          ctx.scale(1, scaleY);

          ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.bezierCurveTo(
            p.size * 0.72,
            -p.size * 0.32,
            p.size * 0.55,
            p.size * 0.62,
            0,
            p.size
          );
          ctx.bezierCurveTo(
            -p.size * 0.55,
            p.size * 0.62,
            -p.size * 0.72,
            -p.size * 0.32,
            0,
            -p.size
          );
          ctx.fill();

          ctx.strokeStyle = `rgba(${p.stroke}, ${p.alpha * 0.45})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
          ctx.restore();
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    const onVisibility = () => {
      paused = document.visibilityState === "hidden";
      if (!paused) rafId = window.requestAnimationFrame(render);
      else window.cancelAnimationFrame(rafId);
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-10"
    />
  );
}
