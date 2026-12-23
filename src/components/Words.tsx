"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { clamp, setVar, useMotionAllowed, useScene } from "@/lib/scroll-scene";

// Khmer has no spaces between words. Breaking anywhere else would pull vowel
// signs and subscripts away from their consonants.
function split(text: string, lang: string) {
  if (!("Segmenter" in Intl)) return text.split(/(?<= )/);
  const words: string[] = [];
  for (const { segment, isWordLike } of new Intl.Segmenter(lang, { granularity: "word" }).segment(text)) {
    if (isWordLike || !words.length) words.push(segment);
    else words[words.length - 1] += segment;
  }
  return words;
}

const wordCache = new WeakMap<HTMLElement, HTMLElement[]>();

/** Bring in the words up to `p` using cached DOM spans (zero querySelectorAll per frame). */
export function paintWords(el: HTMLElement, p: number) {
  let words = wordCache.get(el);
  if (!words) {
    words = [...el.querySelectorAll<HTMLElement>(".word")];
    wordCache.set(el, words);
  }
  const total = words.length + 5;
  for (let i = 0; i < words.length; i++) {
    const raw = clamp(p * total - i, 0, 5);
    const rounded = raw === 0 ? "0" : raw === 5 ? "5" : raw.toFixed(2);
    setVar(words[i], "--t", rounded);
  }
}

interface WordsProps {
  text: string;
  lang: string;
  className?: string;
  /** The surrounding scene calls `paintWords` itself. */
  driven?: boolean;
}

/** Wording that rises into place one word at a time. */
export function Words({ text, lang, className = "", driven = false }: WordsProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const words = useMemo(() => split(text, lang), [text, lang]);
  const motion = useMotionAllowed();

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    wordCache.set(el, [...el.querySelectorAll<HTMLElement>(".word")]);
    // Also refresh any ancestor cache (e.g. GateScene's .welcome-card) when language switches.
    const card = el.closest<HTMLElement>(".welcome-card");
    if (card) wordCache.delete(card);
  }, [words]);

  useScene(ref, "reveal", motion && !driven, (p, el) => paintWords(el, p), text);

  return (
    <span ref={ref} className="words">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => {
          const bare = word.trimEnd();
          return (
            <span key={i}>
              <span className={`word ${className}`}>{bare}</span>
              {bare.length < word.length ? " " : <wbr />}
            </span>
          );
        })}
      </span>
    </span>
  );
}
