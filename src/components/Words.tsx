"use client";

import { useMemo, useRef, type CSSProperties } from "react";
import { useMotionAllowed, useScene } from "@/lib/scroll-scene";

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

interface WordsProps {
  text: string;
  lang: string;
  className?: string;
  /** Let an ancestor's --words drive the entrance instead of the scroll position. */
  driven?: boolean;
}

/** Wording that rises into place one word at a time. */
export function Words({ text, lang, className = "", driven = false }: WordsProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const words = useMemo(() => split(text, lang), [text, lang]);
  const motion = useMotionAllowed();
  useScene(ref, "reveal", motion && !driven, (p, el) => el.style.setProperty("--words", String(p)), text);

  return (
    <span ref={ref} className="words" style={{ "--count": words.length } as CSSProperties}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => {
          const bare = word.trimEnd();
          return (
            <span key={i}>
              <span className={`word ${className}`} style={{ "--i": i } as CSSProperties}>{bare}</span>
              {bare.length < word.length ? " " : <wbr />}
            </span>
          );
        })}
      </span>
    </span>
  );
}
