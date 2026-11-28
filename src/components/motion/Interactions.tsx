"use client";

import { useEffect, useRef } from "react";

/**
 * One client island that powers every decorative motion effect on the page, so
 * the sections themselves stay Server Components:
 *  - scroll reveal: sets data-revealed on [data-reveal] elements as they enter the viewport
 *  - spotlight: pointer coordinates (--mx/--my) on the hovered .spotlight card
 *  - tilt: rotation angles (--rx/--ry) on the hovered .tilt element
 *  - cursor glow: viewport coordinates (--cx/--cy) on the glow layer
 * Everything is skipped when the user prefers reduced motion.
 */
export function Interactions() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveal = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (reduced) {
      reveal.forEach((el) => el.setAttribute("data-revealed", ""));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-revealed", "");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    reveal.forEach((el) => observer.observe(el));

    const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer) return () => observer.disconnect();

    let frame = 0;
    let tilted: HTMLElement | null = null;

    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        glowRef.current?.style.setProperty("--cx", `${event.clientX}px`);
        glowRef.current?.style.setProperty("--cy", `${event.clientY}px`);

        const target = event.target instanceof Element ? event.target : null;
        const card = target?.closest<HTMLElement>(".spotlight");
        if (card) {
          const r = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${event.clientX - r.left}px`);
          card.style.setProperty("--my", `${event.clientY - r.top}px`);
        }

        const tilt = target?.closest<HTMLElement>(".tilt") ?? null;
        if (tilted && tilted !== tilt) resetTilt(tilted);
        tilted = tilt;
        if (tilt) {
          const r = tilt.getBoundingClientRect();
          const x = (event.clientX - r.left) / r.width - 0.5;
          const y = (event.clientY - r.top) / r.height - 0.5;
          tilt.style.setProperty("--rx", `${(-y * 5).toFixed(2)}deg`);
          tilt.style.setProperty("--ry", `${(x * 7).toFixed(2)}deg`);
        }
      });
    };

    const onLeave = () => {
      if (tilted) resetTilt(tilted);
      tilted = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <div ref={glowRef} aria-hidden="true" className="cursor-glow hidden [@media(pointer:fine)]:block" />;
}

function resetTilt(el: HTMLElement) {
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--ry", "0deg");
}
