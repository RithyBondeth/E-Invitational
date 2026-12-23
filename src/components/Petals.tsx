"use client";

import { useEffect, useImperativeHandle, useRef, type Ref } from "react";
import { SILK_PALETTE } from "@/lib/invitation-data";
import { flowerArt } from "@/lib/flying-art";
import { watchVisible } from "@/lib/scroll-scene";

export interface PetalsHandle {
  /** Throw flowers and gold dust from a point in viewport coordinates. */
  burst: (x: number, y: number, petals: number, dust: number) => void;
}

interface Petal {
  x: number; y: number; vx: number; vy: number;
  size: number; angle: number; spin: number; flip: number; flipSpeed: number;
  art: number; front: boolean; loose: boolean; age: number;
}

interface Dust {
  x: number; y: number; vx: number; vy: number;
  size: number; age: number; life: number;
}

const TINTS: [string, string][] = [
  [SILK_PALETTE.lavender, "#8069ad"],
  [SILK_PALETTE.cream, "#dba651"],
  [SILK_PALETTE.skyBlue, "#4f93c0"],
  [SILK_PALETTE.sageGreen, "#8ba344"],
];
const between = (a: number, b: number) => a + Math.random() * (b - a);

function dustSprite() {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 32;
  const c = sprite.getContext("2d")!;
  const glow = c.createRadialGradient(16, 16, 0, 16, 16, 16);
  glow.addColorStop(0, "#fffbe0");
  glow.addColorStop(0.22, "#f3cf7d");
  glow.addColorStop(1, "#e2b14d00");
  c.fillStyle = glow;
  c.fillRect(0, 0, 32, 32);
  return sprite;
}

/**
 * Phka chan flowers in the couple's four silk colours, with floating gold light.
 * Most fall behind the stationery. The few in front keep to the margins so
 * they never cover the wording.
 */
export function Petals({ ref, ambient = true }: { ref?: Ref<PetalsHandle>; ambient?: boolean }) {
  const back = useRef<HTMLCanvasElement>(null);
  const front = useRef<HTMLCanvasElement>(null);
  const throwPetals = useRef<PetalsHandle["burst"]>(() => {});

  useImperativeHandle(ref, () => ({
    burst: (...args) => throwPetals.current(...args),
  }), []);

  useEffect(() => {
    const layers = [back.current!, front.current!];
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const contexts = layers.map((layer) => layer.getContext("2d")!);
    const sprites = flowerArt(TINTS);
    const spark = dustSprite();
    const petals: Petal[] = [];
    const dust: Dust[] = [];
    let width = 0;
    let height = 0;
    let ratio = 1;
    let frame = 0;
    let last = 0;
    let clock = 0;
    let visible = false;

    const place = (petal: Petal, fresh: boolean) => {
      const margin = width * 0.08;
      petal.x = petal.front
        ? Math.random() < 0.5 ? between(0, margin) : between(width - margin, width)
        : between(-20, width);
      petal.y = fresh ? between(-0.1, 1) * height : between(-120, -30);
      petal.vx = 0;
      petal.vy = between(20, 42) * (petal.front ? 1.25 : 1);
    };
    const newPetal = (inFront: boolean): Petal => ({
      x: 0, y: 0, vx: 0, vy: 0, age: 0, loose: false, front: inFront,
      size: inFront ? between(17, 25) : between(9, 21),
      angle: between(0, 6.3), spin: between(-0.7, 0.7),
      flip: between(0, 6.3), flipSpeed: between(0.5, 1.3),
      art: Math.floor(Math.random() * sprites.length),
    });

    const populate = () => {
      const behind = Math.round(Math.min(26, Math.max(12, width / 42)));
      const ahead = width < 700 ? 3 : 4;
      for (let i = 0; i < behind + ahead; i++) {
        const petal = newPetal(i >= behind);
        place(petal, true);
        petals.push(petal);
      }
    };

    throwPetals.current = (clientX, clientY, petalCount, dustCount) => {
      const box = layers[1].getBoundingClientRect();
      const x = clientX - box.left;
      const y = clientY - box.top;
      const force = Math.min(1.25, Math.max(0.8, width / 700));
      if (petals.length > 110) petalCount = 0;
      for (let i = 0; i < petalCount; i++) {
        const angle = between(-Math.PI * 0.95, -Math.PI * 0.05);
        const speed = between(420, 1250) * force;
        petals.push({
          ...newPetal(true), loose: true, x, y, size: between(11, 24),
          vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
          spin: between(-4, 4), flipSpeed: between(3, 7),
        });
      }
      for (let i = 0; i < dustCount; i++) {
        const angle = between(0, Math.PI * 2);
        const speed = between(40, 520) * force;
        dust.push({
          x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 60,
          size: between(2, 7), age: 0, life: between(0.7, 1.9),
        });
      }
      wake();
    };

    const drawPetal = (petal: Petal) => {
      const c = contexts[petal.front ? 1 : 0];
      const turn = Math.cos(petal.flip);
      const fade = petal.loose ? Math.min(1, Math.max(0, (2.7 - petal.age) / 0.9)) : 1;
      c.save();
      c.globalAlpha = fade * (petal.front ? 0.95 : 0.3 + petal.size / 45);
      c.translate(petal.x, petal.y);
      c.rotate(petal.angle);
      c.transform(0.42 + 0.58 * Math.abs(turn), 0.2 * Math.sin(petal.flip * 0.7), 0, 0.82 + 0.18 * Math.cos(petal.flip * 0.7), 0, 0);
      c.drawImage(sprites[petal.art], -petal.size, -petal.size, petal.size * 2, petal.size * 2);
      c.restore();
    };

    const tick = (now: number) => {
      const step = Math.min(0.04, (now - last) / 1000 || 0);
      last = now;
      clock += step;
      for (const c of contexts) {
        c.setTransform(ratio, 0, 0, ratio, 0, 0);
        c.clearRect(0, 0, width, height);
      }

      // Fireflies are a function of time, so nothing needs to be stored.
      const flies = !ambient ? 0 : width < 700 ? 12 : 22;
      if (flies > 0) {
        const c = contexts[0];
        c.globalCompositeOperation = "lighter";
        for (let i = 0; i < flies; i++) {
          const a = i * 2.399;
          const x = width * ((i * 0.618) % 1) + Math.sin(clock * 0.31 + a) * 34;
          const y = height * ((i * 0.377 + 0.07) % 1) + Math.cos(clock * 0.23 + a * 2) * 30;
          const size = 4 + (i % 4) * 2;
          c.globalAlpha = 0.65 * Math.max(0, Math.sin(clock * (0.7 + (i % 5) * 0.13) + a)) ** 2;
          c.drawImage(spark, x - size, y - size, size * 2, size * 2);
        }
        c.globalCompositeOperation = "source-over";
        c.globalAlpha = 1;
      }

      for (let i = petals.length - 1; i >= 0; i--) {
        const petal = petals[i];
        petal.age += step;
        petal.flip += petal.flipSpeed * step;
        petal.angle += petal.spin * step;
        if (petal.loose) {
          const drag = Math.exp(-2.1 * step);
          petal.vx *= drag;
          petal.vy = petal.vy * drag + 125 * step;
          petal.spin *= Math.exp(-0.7 * step);
          petal.flipSpeed = Math.max(1.4, petal.flipSpeed * Math.exp(-0.7 * step));
        }
        const breeze = Math.sin(clock * 0.6 + petal.y * 0.008) * 13 + Math.cos(petal.flip * 0.5) * 9;
        petal.x += (petal.vx + breeze) * step;
        petal.y += petal.vy * step;
        if (petal.loose ? petal.age > 2.7 : petal.y > height + 30) {
          if (petal.loose) {
            petals.splice(i, 1);
            continue;
          }
          place(petal, false);
        }
        drawPetal(petal);
      }

      const f = contexts[1];
      for (let i = dust.length - 1; i >= 0; i--) {
        const speck = dust[i];
        speck.age += step;
        if (speck.age > speck.life) {
          dust.splice(i, 1);
          continue;
        }
        const drag = Math.exp(-2.6 * step);
        speck.vx *= drag;
        speck.vy = speck.vy * drag + 90 * step;
        speck.x += speck.vx * step;
        speck.y += speck.vy * step;
        f.globalAlpha = (1 - speck.age / speck.life) * (0.65 + 0.35 * Math.sin(speck.age * 22 + i));
        f.drawImage(spark, speck.x - speck.size, speck.y - speck.size, speck.size * 2, speck.size * 2);
      }
      f.globalAlpha = 1;

      const busy = ambient || petals.length || dust.length;
      frame = visible && busy ? requestAnimationFrame(tick) : 0;
    };

    const resize = new ResizeObserver(() => {
      width = layers[0].clientWidth;
      height = layers[0].clientHeight;
      ratio = Math.min(devicePixelRatio, 1.5);
      for (const layer of layers) {
        layer.width = Math.round(width * ratio);
        layer.height = Math.round(height * ratio);
      }
      if (ambient && !petals.length && width) populate();
    });
    resize.observe(layers[0]);

    const wake = () => {
      if (frame || !visible) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const unwatch = watchVisible(layers[0], (seen) => {
      visible = seen;
      wake();
    });

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      unwatch();
      throwPetals.current = () => {};
    };
  }, [ambient]);

  return (
    <>
      <canvas ref={back} className="petals petals-back" aria-hidden="true" />
      <canvas ref={front} className="petals petals-front" aria-hidden="true" />
    </>
  );
}
