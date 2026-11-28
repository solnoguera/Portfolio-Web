"use client";

import { useEffect, useState } from "react";

/**
 * Cycles through `words` with a flip-in animation. Screen readers get the full
 * list once (no live updates), and reduced-motion users see the first word only.
 */
export function RotatingWords({ words, interval = 2200 }: { words: string[]; interval?: number }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  return (
    <>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true" className="inline-block [perspective:600px]">
        <span key={index} className="word-in text-gradient">
          {words[index]}
        </span>
      </span>
    </>
  );
}
