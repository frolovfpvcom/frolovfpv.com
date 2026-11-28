"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/** A block glides softly up and fades in the first time it scrolls into view (Peter wants
    things to "pop up slowly" while scrolling). `delay` staggers blocks that sit side by side. */
export function Reveal({
  children,
  className,
  delay = 0,
  id,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  id?: string;
}) {
  // with reduced motion it just appears; same markup either way, so server and browser agree
  const reduced = useReducedMotion();
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={reduced ? { duration: 0 } : { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
