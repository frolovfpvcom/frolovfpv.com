"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

/* The same clip twice, on top of each other: the raw, flat D-log version underneath and the
   graded one on top. A thin white line glides from the top to the bottom, uncovering the
   graded picture, holds a moment, and starts over.

   Until Peter has his own pair of files, both layers play the same clip and the raw look is
   made with a CSS filter (`placeholder`). With real files: pass `raw` and `graded` (same length,
   same start) and leave `placeholder` off. */
export function DlogWipe({
  raw,
  graded,
  poster,
  placeholder = false,
  labels,
}: {
  raw: string;
  graded: string;
  poster?: string;
  placeholder?: boolean;
  labels: { raw: string; graded: string };
}) {
  const box = useRef<HTMLDivElement>(null);
  const rawRef = useRef<HTMLVideoElement>(null);
  const gradedRef = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = box.current;
    const a = rawRef.current;
    const b = gradedRef.current;
    if (!el || !a || !b) return;
    if (reduced) {
      el.style.setProperty("--p", "50%");
      return;
    }
    // keep the two videos on the same frame
    const sync = window.setInterval(() => {
      if (Math.abs(a.currentTime - b.currentTime) > 0.08) b.currentTime = a.currentTime;
    }, 500);
    const SWEEP = 4200;
    const HOLD = 1600;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const k = Math.min(((now - t0) % (SWEEP + HOLD)) / SWEEP, 1);
      const eased = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      el.style.setProperty("--p", `${(eased * 100).toFixed(2)}%`);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(sync);
    };
  }, [reduced]);

  const video = "absolute inset-0 h-full w-full object-cover";
  return (
    <div
      ref={box}
      className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-neutral-800 sm:aspect-[21/9] md:rounded-3xl"
      style={{ ["--p" as string]: "0%" }}
    >
      <video
        ref={rawRef}
        src={raw}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className={video}
        style={placeholder ? { filter: "saturate(0.28) contrast(0.68) brightness(1.12)" } : undefined}
      />
      <video
        ref={gradedRef}
        src={graded}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className={video}
        style={{
          clipPath: "inset(0 0 calc(100% - var(--p)) 0)",
          filter: placeholder ? "saturate(1.25) contrast(1.08)" : undefined,
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 h-0.5 bg-white shadow-[0_0_18px_rgba(255,255,255,0.9)]"
        style={{ top: "var(--p)" }}
      />
      <span className="absolute left-4 top-4 rounded-full bg-black/45 px-3 py-1.5 text-[13px] font-medium text-white backdrop-blur md:left-6 md:top-5">
        {labels.graded}
      </span>
      <span className="absolute bottom-4 left-4 rounded-full bg-black/45 px-3 py-1.5 text-[13px] font-medium text-white backdrop-blur md:bottom-5 md:left-6">
        {labels.raw}
      </span>
    </div>
  );
}
