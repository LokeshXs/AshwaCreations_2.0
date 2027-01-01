"use client";

import { cn } from "cn";
import { Circle, CircleCheck, Loader, Pause, Play } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { easeOut } from "@/components/site/motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const steps = [
  { label: "Trigger", title: "New order received", done: "Website · 10:42:03" },
  { label: "Step 1", title: "Invoice sent as PDF", done: "Gmail · 10:42:05" },
  { label: "Step 2", title: "Stock sheet updated", done: "Google Sheets · 10:42:06" },
  { label: "Step 3", title: "WhatsApp follow-up", done: "WhatsApp · 10:42:08" },
];

/** When each phase starts, in ms. Phase n: step n is running, earlier ones are done. */
const phaseStarts = [0, 1800, 3600, 5400, 8600];
const MESSAGE_AT = 6600;
const DURATION = 12000;

const phaseAt = (time: number) => phaseStarts.findLastIndex((start) => time >= start);
const clock = (ms: number) => `0:${String(Math.floor(ms / 1000)).padStart(2, "0")}`;

export function WorkflowDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduced = usePrefersReducedMotion();
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);

  const elapsed = useRef(0);
  const progress = useMotionValue(0);
  const [second, setSecond] = useState(0);
  const [phase, setPhase] = useState(0);
  const [messageShown, setMessageShown] = useState(false);

  const playing = choice ? choice === "play" : !reduced;
  // With reduced motion the finished workflow is shown until they press play.
  const still = reduced && choice === null;

  useAnimationFrame((_, delta) => {
    if (!playing || !inView) return;
    // Clamp so a throttled tab does not jump ahead.
    elapsed.current = (elapsed.current + Math.min(delta, 64)) % DURATION;
    const time = elapsed.current;
    progress.set(time / DURATION);
    setSecond(Math.floor(time / 1000));
    setPhase(phaseAt(time));
    setMessageShown(time >= MESSAGE_AT);
  });

  useEffect(() => {
    const restart = () => {
      if (window.location.hash !== "#demo") return;
      elapsed.current = 0;
      setChoice("play");
    };
    window.addEventListener("hashchange", restart);
    return () => window.removeEventListener("hashchange", restart);
  }, []);

  const current = still ? steps.length : phase;
  const showMessage = still || messageShown;

  return (
    <div
      ref={ref}
      role="group"
      aria-label="Example: order 1042 handled automatically, from website order to invoice, stock sheet and WhatsApp follow-up"
      className="rounded-[28px] bg-white p-2 shadow-[0_40px_80px_#2e4a5233,0_4px_12px_#2e4a5214] lg:p-2.5"
    >
      <div className="flex flex-col rounded-[20px] bg-[linear-gradient(-148deg,#1E363D_18%,#2E4A52_82%)] p-4 pt-[22px] lg:h-[clamp(540px,calc(100svh-124px),680px)] lg:p-6">
        <div className="lg:px-8 lg:pt-6">
          <p className="text-xl font-semibold tracking-[-0.4px] text-white lg:text-[22px]">
            Order #1042<span className="max-lg:hidden"> · handled automatically</span>
          </p>
          <p className="mt-1 text-sm text-[#A9C2C4] lg:mt-1.5 lg:text-[15px]">
            <span className="lg:hidden">Handled automatically</span>
            <span className="max-lg:hidden">
              Website order → invoice → stock → WhatsApp follow-up
            </span>
          </p>
        </div>

        <ol className="mt-4 flex flex-1 flex-col lg:mt-0 lg:flex-row lg:items-center lg:px-8 lg:pb-16">
          {steps.map((step, index) => (
            <li key={step.label} className="contents">
              {index > 0 && <Connector drawn={current >= index} />}
              <div className="relative lg:min-w-0 lg:flex-1">
                <StepCard
                  {...step}
                  state={current > index ? "done" : current === index ? "running" : "waiting"}
                />
                {index === steps.length - 1 && <FollowUp shown={showMessage} />}
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-4 flex h-11 items-center gap-3.5 rounded-xl bg-black/30 pr-4 pl-1 text-white lg:mt-0">
          <button
            type="button"
            aria-label={playing ? "Pause example" : "Play example"}
            onClick={() => setChoice(playing ? "pause" : "play")}
            className="grid size-9 place-items-center rounded-lg focus-ring [--focus-color:white] transition-[background-color,scale] duration-160 ease-out hover:bg-white/10 active:scale-[0.94]"
          >
            {playing ? (
              <Pause aria-hidden="true" className="size-[18px]" />
            ) : (
              <Play aria-hidden="true" className="size-[18px]" />
            )}
          </button>
          <div aria-hidden="true" className="h-1 flex-1 overflow-hidden rounded-full bg-white/25">
            <motion.div
              className="h-full origin-left bg-lime"
              style={{ scaleX: progress }}
            />
          </div>
          <span aria-hidden="true" className="text-[13px] tabular-nums">
            {clock(second * 1000)} / {clock(DURATION)}
          </span>
        </div>
      </div>
    </div>
  );
}

type StepState = "waiting" | "running" | "done";

function StepCard({
  label,
  title,
  done,
  state,
}: (typeof steps)[number] & { state: StepState }) {
  const running = state === "running";
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 transition-[background-color,border-color,opacity] duration-300 ease-out lg:block lg:p-4 xl:p-5",
        running ? "border-lime bg-lime" : "border-white/15 bg-white/8",
        state === "waiting" && "opacity-45",
      )}
    >
      <div className="min-w-0">
        <p
          className={cn(
            "mb-1.5 text-xs font-semibold transition-[color] duration-300 max-lg:hidden",
            running ? "text-teal-ink" : "text-[#A9C2C4]",
          )}
        >
          {label}
        </p>
        <p
          className={cn(
            "font-semibold transition-[color] duration-300 lg:text-sm xl:text-[17px]",
            running ? "text-teal-ink" : "text-white",
          )}
        >
          {title}
        </p>
        <p
          className={cn(
            "mt-1 text-[13px] tabular-nums transition-[color] duration-300 lg:mt-1.5",
            running ? "text-teal" : "text-[#A9C2C4]",
          )}
        >
          {state === "done" ? done : running ? "Running now" : "Waiting"}
        </p>
      </div>
      <span className="relative size-[18px] shrink-0 lg:absolute lg:top-4 lg:right-4 xl:top-5 xl:right-5">
        <AnimatePresence initial={false}>
          <motion.span
            key={state}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.2, ease: easeOut }}
          >
            {state === "done" ? (
              <CircleCheck aria-hidden="true" className="size-full text-lime" />
            ) : running ? (
              <Loader aria-hidden="true" className="size-full animate-[spin_1.6s_linear_infinite] text-teal-ink motion-reduce:animate-none" />
            ) : (
              <Circle aria-hidden="true" className="size-full text-white/40" />
            )}
          </motion.span>
        </AnimatePresence>
      </span>
    </div>
  );
}

function Connector({ drawn }: { drawn: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "mx-auto h-3 w-0.5 shrink-0 origin-top bg-lime/60 transition-[scale] duration-300 ease-in-out lg:h-0.5 lg:w-5 lg:origin-left xl:w-8",
        drawn ? "scale-100" : "scale-y-0 lg:scale-x-0 lg:scale-y-100",
      )}
    />
  );
}

function FollowUp({ shown }: { shown: boolean }) {
  return (
    <div className="lg:absolute lg:top-full lg:left-1/2 lg:w-[248px] lg:-translate-x-1/2 xl:w-[268px]">
      <span
        aria-hidden="true"
        className={cn(
          "mx-auto block h-4 w-0 border-l-2 border-dashed border-lime transition-[opacity] duration-300 lg:h-14",
          !shown && "opacity-0",
        )}
      />
      <div
        className={cn(
          "origin-top rounded-2xl bg-white p-4 shadow-[0_16px_32px_#00000040] transition-[opacity,scale,translate] duration-500 ease-out",
          !shown && "-translate-y-2 scale-[0.96] opacity-0",
        )}
      >
        <p className="text-xs font-semibold text-teal-mute">WhatsApp · to Priya</p>
        <p className="mt-2 text-sm/5">
          Hi Priya! Hope you’re enjoying your order. Need anything else this week?
        </p>
      </div>
    </div>
  );
}
