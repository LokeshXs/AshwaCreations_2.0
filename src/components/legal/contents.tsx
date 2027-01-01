"use client";

import { Popover } from "@base-ui/react/popover";
import { cn } from "cn";
import { ChevronDown } from "lucide-react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";

type Entry = { id: string; title: string };

/** Height of one sidebar row plus its 2px gap. The marker moves by this much. */
const ROW = 42;

/** The section being read: the last one whose heading has passed the header. */
function useCurrentSection(entries: Entry[]) {
  const [current, setCurrent] = useState(0);
  // A chosen section stays marked until the reader scrolls on their own, since
  // the last few sections are too short to reach the top of the window.
  const chosen = useRef(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", () => {
    if (chosen.current) return;
    const { scrollHeight, clientHeight, scrollTop } = document.documentElement;
    if (scrollTop + clientHeight >= scrollHeight - 2) {
      setCurrent(entries.length - 1);
      return;
    }
    const passed = entries.findLastIndex(({ id }) => {
      const section = document.getElementById(id);
      return section && section.getBoundingClientRect().top <= 140;
    });
    setCurrent(Math.max(passed, 0));
  });

  useEffect(() => {
    const release = () => {
      chosen.current = false;
    };
    const events = ["wheel", "touchmove", "keydown", "pointerdown"] as const;
    events.forEach((name) => window.addEventListener(name, release, { passive: true }));
    return () => events.forEach((name) => window.removeEventListener(name, release));
  }, []);

  const choose = (index: number) => {
    chosen.current = true;
    setCurrent(index);
  };

  return [current, choose] as const;
}

export function Contents({ entries }: { entries: Entry[] }) {
  const [current, choose] = useCurrentSection(entries);
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav
        aria-label="On this page"
        className="sticky top-24 hidden max-h-[calc(100dvh-7rem)] w-[280px] shrink-0 self-start overflow-y-auto text-[15px] lg:block"
      >
        <p className="px-3.5 pb-2.5 font-semibold">On this page</p>
        <ul className="relative flex flex-col gap-0.5">
          <li
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-10 rounded-[10px] bg-[#EAF5E3] transition-[translate] duration-200 ease-out motion-reduce:transition-none"
            style={{ translate: `0 ${current * ROW}px` }}
          />
          {entries.map(({ id, title }, index) => (
            <li key={id} className="relative">
              <a
                href={`#${id}`}
                onClick={() => choose(index)}
                aria-current={index === current ? "location" : undefined}
                className={cn(
                  "flex h-10 items-center rounded-[10px] px-3.5 focus-ring [--focus-offset:-3px] transition-[color] duration-150",
                  index === current ? "font-semibold text-teal-ink" : "text-[#48636C] hover:text-teal-ink",
                )}
              >
                {title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* On phones it opens over the text, so choosing a section never shifts the page. */}
      <Popover.Root open={open} onOpenChange={setOpen}>
        <Popover.Trigger className="group flex h-[52px] w-full cursor-pointer items-center justify-between rounded-[14px] border border-input bg-white px-[18px] font-semibold focus-ring active:bg-wash lg:hidden">
          On this page
          <ChevronDown
            aria-hidden="true"
            className="size-5 transition-[rotate] duration-200 ease-out group-data-popup-open:rotate-180"
          />
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner
            sideOffset={6}
            collisionAvoidance={{ side: "none", fallbackAxisSide: "none" }}
            className="z-30 lg:hidden">
            <Popover.Popup
              finalFocus={(type) => type === "keyboard"}
              className="max-h-(--available-height) w-(--anchor-width) origin-top overflow-y-auto overscroll-contain rounded-[14px] border border-input bg-white p-1 shadow-[0_16px_40px_#2e4a5226] outline-none transition-[opacity,scale] duration-200 ease-out data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-ending-style:duration-150 data-starting-style:scale-[0.98] data-starting-style:opacity-0 motion-reduce:data-ending-style:scale-100 motion-reduce:data-starting-style:scale-100"
            >
              <nav aria-label="On this page">
                <ul>
                  {entries.map(({ id, title }, index) => (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        onClick={() => {
                          choose(index);
                          setOpen(false);
                        }}
                        aria-current={index === current ? "location" : undefined}
                        className={cn(
                          "flex min-h-11 items-center rounded-[10px] px-3.5 focus-ring [--focus-offset:-3px] active:bg-wash",
                          index === current ? "bg-[#EAF5E3] font-semibold" : "text-[#48636C]",
                        )}
                      >
                        {title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    </>
  );
}
