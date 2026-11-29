"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Once-only entrance: 8px rise and fade, so the eye lands on the block that
 * just arrived. Static under reduced motion.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section";
}) {
  const C = motion[as];
  // Identical markup on server and client. Reduced motion is handled by
  // <MotionConfig reducedMotion="user"> in the layout: the rise is dropped
  // and only the opacity fade remains.
  return (
    <C
      className={className}
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.32, delay, ease: [0.2, 0, 0, 1] }}
    >
      {children}
    </C>
  );
}
