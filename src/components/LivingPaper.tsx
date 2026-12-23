"use client";

import { useEffect, useRef } from "react";
import { watchVisible } from "@/lib/scroll-scene";

export type LetterPhase = "sealed" | "opening" | "open";

const VERTEX = `
attribute vec2 p;
varying vec2 uv;
void main() {
  uv = vec2(p.x, 1.0 - p.y);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

// The artwork is close to symmetrical, so each corner is handled in mirrored
// coordinates: m.x is the distance from the nearer side of the sheet.
const FRAGMENT = `
precision highp float;
varying vec2 uv;
uniform sampler2D art;
uniform vec2 res;
uniform float time, grow, bloom;
uniform vec3 light; // pointer x, y and strength

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

void main() {
  float right = step(0.5, uv.x);
  vec2 m = vec2(mix(uv.x, 1.0 - uv.x, right), uv.y);
  float tall = res.y / res.x;

  // Printed border and embossed corners stay still. Only the lotus beds move.
  float bed = smoothstep(0.44, 0.52, m.y) * (1.0 - smoothstep(0.31, 0.37, m.x))
    * step(0.0225, m.x) * step(m.y, 0.979);

  // The lotus opens around its heart, then breathes.
  vec2 heart = vec2(0.119, 0.848);
  vec2 off = (m - heart) * vec2(1.0, tall);
  float petals = 1.0 - smoothstep(0.03, 0.17, length(off));
  float breath = 0.045 * sin(time * 1.25 + right * 1.9);
  float size = mix(1.0, mix(0.62, 1.0, bloom) + breath * min(bloom, 1.0), petals);
  float turn = petals * ((1.0 - bloom) * 0.4 + 0.035 * sin(time * 0.9 + right * 2.4));
  off = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * off / size;
  vec2 s = mix(m, heart + off / vec2(1.0, tall), bed);

  // A breeze that is strongest at the buds and nothing at the roots.
  float height = clamp((0.98 - m.y) / 0.45, 0.0, 1.0);
  float gust = sin(time * 1.15 - height * 2.6 + right * 1.3)
    + 0.45 * sin(time * 2.3 - height * 5.0 + right * 2.7);
  s.x += gust * 0.0085 * bed * (0.3 + 0.7 * height)
    * smoothstep(0.0225, 0.075, m.x) * step(0.0225, s.x);
  s.x = mix(s.x, max(s.x, 0.0225), bed);

  vec3 ink = texture2D(art, vec2(mix(s.x, 1.0 - s.x, right), s.y), -0.6).rgb;

  // Before the gold reaches it, the bed is blank paper from the same sheet.
  vec3 blank = texture2D(art, vec2(mix(m.x + 0.34, 0.66 - m.x, right), uv.y), -0.6).rgb;
  float reach = length((m - vec2(0.03, 0.985)) * vec2(1.25, 1.0)) / 0.47
    + 0.035 * sin(m.x * 70.0) * sin(m.y * 55.0);
  float drawn = smoothstep(reach - 0.02, reach + 0.09, grow * 1.35);
  vec3 col = mix(ink, mix(blank, ink, drawn), bed);

  float gold = smoothstep(0.2, 0.42, col.r - col.b);
  float edge = 4.0 * drawn * (1.0 - drawn) * bed;
  col += edge * gold * vec3(0.5, 0.36, 0.12);

  // Hot-stamped foil: a slow diagonal reflection, plus one under the pointer.
  float sweep = fract(time * 0.095) * 3.4 - 0.7;
  float band = exp(-pow((uv.x * 0.55 + uv.y - sweep) * 7.5, 2.0));
  float touch = light.z * exp(-dot((uv - light.xy) * vec2(1.0, tall), (uv - light.xy) * vec2(1.0, tall)) * 22.0);
  float shine = clamp(band + touch, 0.0, 1.0);
  col = mix(col, col * vec3(0.93, 0.86, 0.72), gold * 0.55);
  col = mix(col, vec3(0.98, 0.79, 0.42), gold * shine * 0.72);

  vec2 cell = floor(uv * res / 5.0);
  float seed = hash(cell);
  float twinkle = step(0.965, seed) * pow(max(0.0, sin(time * 1.7 + seed * 900.0)), 14.0);
  vec2 dot2 = fract(uv * res / 5.0) - 0.5;
  col += gold * twinkle * smoothstep(0.5, 0.0, length(dot2)) * vec3(0.9, 0.8, 0.5);

  gl_FragColor = vec4(col, 1.0);
}`;

const GROW_DELAY = 2350; // The letter is almost flat by now.
const GROW_TIME = 3000;

const easeOutBack = (t: number) => 1 + 2.3 * (t - 1) ** 3 + 1.3 * (t - 1) ** 2;
const clamp = (t: number) => Math.min(1, Math.max(0, t));

/**
 * Brings the printed lotus artwork to life. It draws over the static
 * background image, which remains when WebGL or motion is unavailable.
 */
export function LivingPaper({ phase }: { phase: LetterPhase }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const growAt = useRef<number | null>(null);
  const wake = useRef<() => void>(() => {});

  useEffect(() => {
    if (phase === "sealed" || growAt.current !== null) return;
    growAt.current = performance.now() + (phase === "opening" ? GROW_DELAY : 0);
    wake.current();
  }, [phase]);

  useEffect(() => {
    const el = canvas.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const gl = el.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "low-power" });
    if (!gl) return;

    const program = gl.createProgram()!;
    for (const [type, source] of [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, FRAGMENT],
    ] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("Letter animation unavailable:", gl.getProgramInfoLog(program));
      gl.deleteProgram(program);
      return;
    }
    gl.useProgram(program);

    const quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
    const corner = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

    const at = (name: string) => gl.getUniformLocation(program, name);
    const u = { res: at("res"), time: at("time"), grow: at("grow"), bloom: at("bloom"), light: at("light") };
    const texture = gl.createTexture();
    const pointer = { x: 0.5, y: 0.5, on: 0, strength: 0 };
    let ready = false;
    let visible = true;
    let frame = 0;

    const draw = () => {
      const now = performance.now();
      const age = growAt.current === null ? -1 : now - growAt.current;
      pointer.strength += (pointer.on - pointer.strength) * 0.08;
      gl.uniform2f(u.res, el.clientWidth, el.clientHeight);
      gl.uniform1f(u.time, Math.max(0, age) / 1000);
      gl.uniform1f(u.grow, 1 - (1 - clamp(age / GROW_TIME)) ** 1.6);
      gl.uniform1f(u.bloom, easeOutBack(clamp((age - 450) / 2100)));
      gl.uniform3f(u.light, pointer.x, pointer.y, pointer.strength);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const tick = () => {
      frame = 0;
      if (!ready || !visible || gl.isContextLost()) return;
      draw();
      if (growAt.current !== null) frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    wake.current = start;

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio, 1.5);
      el.width = Math.round(el.clientWidth * ratio);
      el.height = Math.round(el.clientHeight * ratio);
      gl.viewport(0, 0, el.width, el.height);
      if (ready) draw();
    });
    resize.observe(el);

    const unwatch = watchVisible(el, (seen) => {
      visible = seen;
      if (visible) start();
    });

    const sheet = el.parentElement!;
    const onMove = (event: PointerEvent) => {
      const box = sheet.getBoundingClientRect();
      pointer.x = (event.clientX - box.left) / box.width;
      pointer.y = (event.clientY - box.top) / box.height;
      pointer.on = 1;
    };
    const onLeave = () => { pointer.on = 0; };
    const onLost = () => { el.style.visibility = "hidden"; };
    sheet.addEventListener("pointermove", onMove, { passive: true });
    sheet.addEventListener("pointerleave", onLeave);
    sheet.addEventListener("pointercancel", onLeave);
    el.addEventListener("webglcontextlost", onLost);

    const image = new Image();
    image.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      ready = true;
      draw();
      el.style.visibility = "inherit";
      start();
    };
    image.src = "/images/lotus-letter.webp";

    return () => {
      image.onload = null;
      wake.current = () => {};
      cancelAnimationFrame(frame);
      resize.disconnect();
      unwatch();
      sheet.removeEventListener("pointermove", onMove);
      sheet.removeEventListener("pointerleave", onLeave);
      sheet.removeEventListener("pointercancel", onLeave);
      el.removeEventListener("webglcontextlost", onLost);
      gl.deleteTexture(texture);
      gl.deleteBuffer(quad);
      gl.deleteProgram(program);
    };
  }, []);

  return <canvas ref={canvas} className="living-paper" style={{ visibility: "hidden" }} aria-hidden="true" />;
}
