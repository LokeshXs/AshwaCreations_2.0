import type { CSSProperties } from "react";

/** Timing for `animate-enter`: when it starts (ms) and how far it rises (px). */
export const enterAfter = (delay: number, rise = 16) =>
  ({ animationDelay: `${delay}ms`, "--rise": `${rise}px` }) as CSSProperties;
