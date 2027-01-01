"use client";

import { MotionConfig, motion } from "motion/react";
import type { ReactNode } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

/** Same curve as --ease-out in globals.css. */
export const easeOut = [0.23, 1, 0.32, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** One entrance for one block, the first time it scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = usePrefersReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.6, ease: easeOut, delay: reduced ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}

/** A small story that plays once in view. Its Beats are timed from the start. */
export function Scene({
  children,
  className,
  amount = 0.6,
}: {
  children: ReactNode;
  className?: string;
  amount?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
    >
      {children}
    </motion.div>
  );
}

const beats = {
  rise: { opacity: 0, y: 10 },
  pop: { opacity: 0, scale: 0.92 },
  fade: { opacity: 0 },
  wipe: { opacity: 1, scaleX: 0 },
};

export function Beat({
  children,
  className,
  at = 0,
  kind = "rise",
}: {
  children?: ReactNode;
  className?: string;
  /** Seconds after the scene starts. */
  at?: number;
  kind?: keyof typeof beats;
}) {
  const reduced = usePrefersReducedMotion();
  return (
    <motion.div
      className={className}
      variants={{
        hidden: beats[kind],
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          scaleX: 1,
          transition:
            kind === "pop"
              ? {
                  type: "spring",
                  duration: 0.45,
                  bounce: 0.25,
                  delay: reduced ? 0 : at,
                }
              : { duration: 0.45, ease: easeOut, delay: reduced ? 0 : at },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Typing dots that hold a reply's place until it lands. Put it in the same
 * `relative` box as the reply's Beat, and start that Beat at `at + duration`.
 */
export function Typing({ at, duration = 0.8 }: { at: number; duration?: number }) {
  const reduced = usePrefersReducedMotion();
  if (reduced) return null;
  return (
    <motion.span
      aria-hidden="true"
      className="absolute top-0 left-0 flex h-9 items-center gap-1 rounded-[14px] bg-white px-3"
      variants={{
        hidden: { opacity: 0 },
        show: {
          opacity: [0, 1, 1, 0],
          transition: { delay: at, duration: duration + 0.15, times: [0, 0.15, 0.85, 1] },
        },
      }}
    >
      {[0, 1, 2].map((dot) => (
        <motion.span
          key={dot}
          className="size-1.5 rounded-full bg-teal-mute"
          variants={{
            hidden: { y: 0 },
            show: {
              y: [0, -3, 0],
              transition: { delay: at + dot * 0.12, duration: 0.45, repeat: 1, ease: "easeInOut" },
            },
          }}
        />
      ))}
    </motion.span>
  );
}
