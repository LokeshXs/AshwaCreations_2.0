"use client";

import { motion, useMotionTemplate, useScroll } from "motion/react";
import { type ReactNode, useRef } from "react";

/**
 * On roomy screens the row pins and vertical scroll drives it sideways.
 * Elsewhere (see the `unpin` variant) it is an ordinary swipeable row.
 *
 * --dist is how far the row has to travel: 7 cards x 400px + 6 gaps x 24px,
 * plus the side padding, minus the screen.
 */
export function CardTrack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const transform = useMotionTemplate`translate3d(calc(${scrollYProgress} * -1 * var(--dist)), 0, 0)`;

  return (
    <div
      ref={ref}
      className="mt-8 [--dist:calc(2944px+2*var(--side)-100vw)] [--side:16px] md:mt-14 md:[--side:40px] xl:[--side:max(72px,calc((100vw-1296px)/2))] pin:-mt-16 pin:h-[calc(100svh+var(--dist))]"
    >
      <div className="pin:sticky pin:top-0 pin:flex pin:h-svh pin:flex-col pin:justify-center pin:overflow-hidden pin:pt-20">
        <div className="unpin:snap-x unpin:snap-mandatory unpin:scroll-px-(--side) unpin:overflow-x-auto unpin:overscroll-x-contain unpin:[scrollbar-width:none]">
          <motion.ul
            style={{ transform }}
            className="flex w-max gap-3 px-(--side) md:gap-6 unpin:transform-none!"
          >
            {children}
          </motion.ul>
        </div>
        <div
          aria-hidden="true"
          className="mx-(--side) mt-8 hidden h-0.5 w-[280px] shrink-0 overflow-hidden rounded-full bg-teal/10 pin:block"
        >
          <motion.div
            className="h-full origin-left bg-teal"
            style={{ scaleX: scrollYProgress }}
          />
        </div>
      </div>
    </div>
  );
}
