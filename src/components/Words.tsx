"use client";

import { useMemo, useRef } from "react";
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

/** Bring in the words up to `p`. Only the few that are moving are touched. */
export function paintWords(el: HTMLElement, p: number) {
  const words = el.querySelectorAll<HTMLElement>(".word");
  words.forEach((word, i) => setVar(word, "--t", clamp(p * (words.length + 5) - i, 0, 5).toFixed(2)));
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
