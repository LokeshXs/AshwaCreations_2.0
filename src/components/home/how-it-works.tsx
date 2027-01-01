"use client";

import { Tabs } from "@base-ui/react/tabs";
import { cn } from "cn";
import {
  CircleCheck,
  Coffee,
  House,
  type LucideIcon,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { BookCallLink } from "@/components/site/button-link";
import { easeOut, Reveal } from "@/components/site/motion";
import { SectionHeading } from "@/components/site/section-heading";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

type Industry = {
  id: string;
  icon: LucideIcon;
  name: string;
  summary: string;
  client: string;
  notes: string[];
  startWith: string;
  plan: string;
  planSteps: string[];
  result: string;
  stats: [value: string, label: string][];
  tuned: string;
};

const industries: Industry[] = [
  {
    id: "cafes",
    icon: Coffee,
    name: "Cafes & restaurants",
    summary: "Bookings, orders and regulars.",
    client: "Brew & Co.",
    notes: [
      "Same 5 WhatsApp questions, all day",
      "Weekend bookings and no-shows",
      "Regulars drift away after a month",
    ],
    startWith: "bookings on WhatsApp",
    plan: "WhatsApp bookings",
    planSteps: [
      "Customer asks to book",
      "Bot checks tables, confirms",
      "Reminder 2 hours before",
    ],
    result: "WhatsApp bookings",
    stats: [
      ["64", "bookings this week"],
      ["0", "missed messages"],
    ],
    tuned: "added Sunday brunch hours to replies",
  },
  {
    id: "shops",
    icon: ShoppingBag,
    name: "Shops & online stores",
    summary: "Orders, invoices and stock.",
    client: "Kaira Home",
    notes: [
      "Orders copied into a sheet by hand",
      "Invoices made one by one every evening",
      "Stock runs out without warning",
    ],
    startWith: "order → invoice → stock",
    plan: "Order to invoice",
    planSteps: [
      "New order on your store",
      "Invoice created and emailed",
      "Stock updated, low-stock alert",
    ],
    result: "Order automation",
    stats: [
      ["212", "invoices this month"],
      ["0", "typed by hand"],
    ],
    tuned: "added your logo to invoice PDFs",
  },
  {
    id: "real-estate",
    icon: House,
    name: "Real estate",
    summary: "Answers every client enquiry.",
    client: "Skyline Realty",
    notes: [
      "Every listing gets the same questions: price, size, location",
      "Late-night enquiries wait until morning",
      "Agents juggle site-visit timings by hand",
    ],
    startWith: "a WhatsApp enquiry bot",
    plan: "Property enquiry bot",
    planSteps: [
      "Client asks about a listing",
      "Bot sends price, photos, map",
      "Visit requests go to your agent",
    ],
    result: "Property enquiry bot",
    stats: [
      ["146", "enquiries answered"],
      ["38", "leads sent to agents"],
    ],
    tuned: "added office hours to replies",
  },
];

export function HowItWorks() {
  const [active, setActive] = useState(industries[0].id);
  const [auto, setAuto] = useState(true);
  const [hovering, setHovering] = useState(false);
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { amount: 0.4 });

  const index = industries.findIndex((item) => item.id === active);
  const industry = industries[index];
  const rotating = auto && !reduced;

  // On small screens the tabs are a swipeable row: keep the active one visible.
  useEffect(() => {
    const list = listRef.current;
    const tab = list?.children[index] as HTMLElement | undefined;
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: tab.offsetLeft - 16, behavior: reduced ? "auto" : "smooth" });
  }, [index, reduced]);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="scroll-mt-4 bg-white px-4 py-[72px] md:px-10 md:pt-[120px] md:pb-32 xl:px-[72px]"
    >
      <div className="mx-auto max-w-[1296px]">
        <Reveal>
          <SectionHeading
            title={
              <>
                One call to start. <br />
                Then it runs on its own.
              </>
            }
          />
        </Reveal>

        <Tabs.Root
          value={active}
          orientation="vertical"
          onValueChange={(value) => {
            setActive(value);
            setAuto(false); // They are driving now.
          }}
          onPointerEnter={(event) => event.pointerType === "mouse" && setHovering(true)}
          onPointerLeave={() => setHovering(false)}
          className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-7 md:mt-14 xl:grid-cols-[308px_minmax(0,1fr)] xl:gap-12"
        >
          <div className="contents xl:block">
            <Tabs.List
              ref={listRef}
              aria-label="Choose your type of business"
              className="relative -mx-4 flex gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none] md:-mx-10 md:px-10 xl:mx-0 xl:flex-col xl:overflow-visible xl:p-0"
            >
              {industries.map((item) => (
                <IndustryTab
                  key={item.id}
                  industry={item}
                  selected={item.id === active}
                  rotating={rotating}
                  paused={hovering || !inView}
                  onElapsed={() => setActive(industries[(index + 1) % industries.length].id)}
                />
              ))}
            </Tabs.List>
            <BookCallLink arrow className="mt-6 max-xl:hidden" />
          </div>

          <Tabs.Panel
            value={active}
            tabIndex={-1}
            className="grid gap-8 outline-none lg:grid-cols-3 lg:gap-5"
          >
            <Step
              title="Free 30-minute call"
              description="Tell us how your day runs. We point out what to automate first, in plain words."
              tint="from-[#D3E9E8] to-[#EEF6EC]"
              swapKey={active}
            >
              <div className={panel}>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[13px] font-semibold">Call notes · {industry.client}</p>
                  <p className="shrink-0 text-[11px] text-teal-mute">30&nbsp;min</p>
                </div>
                <ul className="mt-2 flex flex-col gap-2 text-xs/4">
                  {industry.notes.map((note) => (
                    <li key={note} className="flex gap-2">
                      <span aria-hidden="true" className="mt-[5px] size-1.5 shrink-0 rounded-full bg-teal-mute" />
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="flex w-fit items-center gap-1.5 rounded-full bg-lime px-2.5 py-1.5 text-[11px] font-semibold">
                <Sparkles aria-hidden="true" className="size-[13px] shrink-0" />
                Start with: {industry.startWith}
              </p>
            </Step>

            <Step
              title="We map it, then build it"
              description="You get a written plan and a quote. We build it, test it with your real questions and show you as we go."
              tint="from-[#E3F2C9] to-[#F5F9EA]"
              swapKey={active}
              delay={0.05}
            >
              <div className={panel}>
                <p className="text-[13px] font-semibold">Plan · {industry.plan}</p>
                <ol className="mt-2 flex flex-col gap-2 text-xs/4 font-medium">
                  {industry.planSteps.map((text, number) => (
                    <li key={text} className="flex items-center gap-2.5 rounded-lg bg-wash px-2.5 py-[7px]">
                      <span aria-hidden="true" className="grid size-[18px] shrink-0 place-items-center rounded-full bg-teal text-[10px] font-semibold text-white">
                        {number + 1}
                      </span>
                      {text}
                    </li>
                  ))}
                </ol>
              </div>
              <p className="flex w-fit items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-1.5 text-[11px] font-semibold">
                <CircleCheck aria-hidden="true" className="size-[13px] shrink-0 text-olive" />
                Plan approved · build started
              </p>
            </Step>

            <Step
              title="It runs. We keep tuning."
              description="We launch, watch real conversations and adjust. Support is included after launch."
              tint="from-[#D8E8E4] to-[#EEF4F2]"
              swapKey={active}
              delay={0.09}
            >
              <div className={panel}>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[13px] font-semibold">{industry.result}</p>
                  <p className="flex items-center gap-[5px] rounded-full bg-lime px-2 py-[3px] text-[10px] font-semibold">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-teal-ink" />
                    Live
                  </p>
                </div>
                <dl className="mt-2 grid grid-cols-2 gap-2">
                  {industry.stats.map(([value, label]) => (
                    <div key={label} className="flex flex-col-reverse justify-end gap-0.5 rounded-[10px] bg-wash p-2.5">
                      <dt className="text-[11px]/[14px] text-teal-mute">{label}</dt>
                      <dd className="text-xl font-semibold tracking-[-0.5px] tabular-nums">{value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-2 text-xs/[17px] text-teal-mute">Tuned: {industry.tuned}</p>
              </div>
              <p className="text-xs text-teal-mute">Sample figures</p>
            </Step>
          </Tabs.Panel>
          <BookCallLink arrow size="pill-lg" className="xl:hidden md:justify-self-start" />
        </Tabs.Root>
      </div>
    </section>
  );
}

const panel = "w-full rounded-[14px] bg-white p-4 shadow-[0_10px_26px_#2e4a521a]";

function IndustryTab({
  industry,
  selected,
  rotating,
  paused,
  onElapsed,
}: {
  industry: Industry;
  selected: boolean;
  rotating: boolean;
  paused: boolean;
  onElapsed: () => void;
}) {
  const Icon = industry.icon;
  return (
    <Tabs.Tab
      value={industry.id}
      className="group relative flex shrink-0 cursor-pointer items-center gap-2.5 rounded-[14px] border border-line p-1.5 pr-4 text-left focus-ring [--focus-offset:-3px] transition-[scale] duration-160 ease-out active:scale-[0.98] xl:gap-3.5 xl:border-transparent xl:p-3 xl:pb-[22px]"
    >
      {selected && (
        <motion.span
          aria-hidden="true"
          layoutId="industry"
          className="absolute -inset-px rounded-[14px] bg-wash"
          transition={{ type: "spring", duration: 0.4, bounce: 0.1 }}
        />
      )}
      <span
        className={cn(
          "relative grid size-9 shrink-0 place-items-center rounded-[10px] transition-[background-color] duration-200 xl:size-11",
          selected ? "bg-lime" : "bg-wash",
        )}
      >
        <Icon aria-hidden="true" className="size-[18px] xl:size-5" />
      </span>
      <span className="relative">
        <span
          className={cn(
            "block text-[15px] font-semibold transition-[color] duration-200 group-hover:text-teal-ink xl:text-base",
            selected ? "text-teal-ink" : "text-teal-mute",
          )}
        >
          {industry.name}
        </span>
        <span className="block text-sm text-teal-mute max-xl:hidden">{industry.summary}</span>
      </span>
      {selected && rotating && (
        <span
          aria-hidden="true"
          className="absolute inset-x-3 bottom-3 h-0.5 overflow-hidden rounded-full bg-teal/10 max-xl:opacity-0"
        >
          {/* The bar is the timer: when it fills, the next tab opens. */}
          <span
            className="block h-full origin-left animate-fill bg-teal"
            style={{ animationPlayState: paused ? "paused" : "running" }}
            onAnimationEnd={onElapsed}
          />
        </span>
      )}
    </Tabs.Tab>
  );
}

function Step({
  title,
  description,
  tint,
  swapKey,
  delay = 0,
  children,
}: {
  title: string;
  description: string;
  tint: string;
  swapKey: string;
  delay?: number;
  children: ReactNode;
}) {
  const reduced = usePrefersReducedMotion();
  return (
    <div className="flex flex-col gap-4">
      <div className={cn("relative grid h-[280px] place-items-center overflow-hidden rounded-[20px] bg-linear-to-b p-4 min-[1400px]:p-[22px] lg:h-[300px]", tint)}>
        <AnimatePresence initial={false}>
          <motion.div
            key={swapKey}
            className="col-start-1 row-start-1 flex w-full max-w-[340px] flex-col gap-2.5"
            initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{
              opacity: 0,
              filter: "blur(4px)",
              transition: { duration: 0.15, ease: easeOut },
            }}
            transition={{ duration: 0.35, ease: easeOut, delay: reduced ? 0 : delay }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </div>
      <div>
        <h3 className="text-xl font-semibold tracking-[-0.4px]">{title}</h3>
        <p className="mt-1.5 text-[15px]/[23px] text-teal-mute">{description}</p>
      </div>
    </div>
  );
}
