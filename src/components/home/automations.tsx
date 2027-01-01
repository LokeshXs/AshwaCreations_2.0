import { cn } from "cn";
import {
  ArrowRight,
  Bell,
  CalendarCheck,
  Check,
  CircleCheck,
  ListChecks,
  MessageCircle,
  Star,
  Zap,
} from "lucide-react";
import type { ReactNode } from "react";
import { Beat, Reveal, Scene } from "@/components/site/motion";
import { SectionHeading } from "@/components/site/section-heading";
import { site } from "@/lib/site";
import { CardTrack } from "./card-track";

const tints = {
  sky: "from-[#D3E9E8] to-[#EEF6EC]",
  lime: "from-[#E3F2C9] to-[#F5F9EA]",
  sage: "from-[#D8E8E4] to-[#EEF4F2]",
  meadow: "from-[#E6F0D4] to-[#F3F8EE]",
};

const cards: {
  trigger: string;
  title: string;
  description: string;
  tint: keyof typeof tints;
  visual: ReactNode;
}[] = [
  {
    trigger: "When a new order comes in",
    title: "Every order gets its invoice.",
    description:
      "When an order comes in, the invoice is created, sent as a PDF and logged. Nobody types a thing.",
    tint: "sky",
    visual: <Invoice />,
  },
  {
    trigger: "When an invoice is overdue",
    title: "Unpaid invoices chase themselves.",
    description:
      "Polite WhatsApp reminders go out on the days you choose, and stop the moment payment lands.",
    tint: "lime",
    visual: <Reminder />,
  },
  {
    trigger: "When a customer messages",
    title: "Common questions, answered in seconds.",
    description:
      "Hours, prices, menus and order status, answered on WhatsApp day and night, with a hand-off to your team when needed.",
    tint: "sage",
    visual: <Chat />,
  },
  {
    trigger: "When a form is submitted",
    title: "No lead waits until Monday.",
    description:
      "An AI agent replies to new enquiries in minutes, asks the right questions and books the call on your calendar.",
    tint: "meadow",
    visual: <Lead />,
  },
  {
    trigger: "When a sale is made",
    title: "Your stock sheet updates itself.",
    description:
      "Every sale adjusts the count in your sheet, and you get a heads-up before anything runs out.",
    tint: "sky",
    visual: <Stock />,
  },
  {
    trigger: "Every day at 9pm",
    title: "Your day, summed up at 9pm.",
    description:
      "A short summary lands on your phone every evening: sales, unpaid invoices and anything that needs you tomorrow.",
    tint: "lime",
    visual: <Summary />,
  },
  {
    trigger: "A day after delivery",
    title: "Happy customers leave reviews.",
    description:
      "A day after a good visit or delivery, customers get a friendly nudge with your review link. No awkward asking.",
    tint: "sage",
    visual: <Review />,
  },
];

export function Automations() {
  return (
    <section id="automate" className="scroll-mt-4 bg-mist pt-[72px] pb-[72px] md:pt-[120px]">
      <Reveal className="relative z-10 mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-6 px-4 md:px-10 xl:px-[72px]">
        <SectionHeading title={<>If your team does it every day, <br className="max-md:hidden" />it can run on its own.</>}>
          A few things we can take off your team’s plate. Each one runs in the
          background, on the tools you already use.
        </SectionHeading>
        <AskUs className="max-md:hidden" />
      </Reveal>

      <CardTrack>
        {cards.map((card) => (
          <li
            key={card.title}
            className="flex w-[min(316px,82vw)] shrink-0 snap-start flex-col gap-[18px] md:w-[400px]"
          >
            <Scene
              className={cn(
                "relative flex h-[384px] flex-col items-center justify-center gap-3.5 rounded-3xl bg-linear-to-b p-5 md:h-[480px] md:p-7 pin:h-[min(480px,calc(100svh-340px))]",
                tints[card.tint],
              )}
            >
              <p className="absolute top-4 left-4 flex items-center gap-1.5 rounded-full border border-white bg-white/70 py-1.5 pr-3 pl-2 text-xs font-semibold md:top-6 md:left-6">
                <Zap aria-hidden="true" className="size-3.5 text-olive" />
                {card.trigger}
              </p>
              {card.visual}
            </Scene>
            <div className="px-1">
              <h3 className="text-xl font-semibold tracking-[-0.4px]">{card.title}</h3>
              <p className="mt-1.5 text-base/6 text-teal-mute">{card.description}</p>
            </div>
          </li>
        ))}
      </CardTrack>
      <AskUs className="mt-8 ml-4 md:hidden" />
    </section>
  );
}

function AskUs({ className }: { className?: string }) {
  return (
    <a
      href={`mailto:${site.email}`}
      className={cn(
        "group inline-flex items-center gap-1.5 rounded-md text-[15px] font-semibold focus-ring",
        className,
      )}
    >
      Don’t see yours? Ask us
      <span className="sr-only"> by email</span>
      <ArrowRight
        aria-hidden="true"
        className="size-4 transition-[translate] duration-200 ease-out group-hover:translate-x-0.5"
      />
    </a>
  );
}

const panel = "w-full rounded-2xl bg-white p-[18px] shadow-panel";

function Invoice() {
  const rows = [
    ["Billed to", "Priya Sharma"],
    ["Items", "2 × Cold brew pack"],
    ["Sent to", "priya@example.com"],
  ];
  return (
    <>
      <div className={panel}>
        <div className="flex justify-between pb-2 text-[15px] font-semibold">
          <span>Invoice #1042</span>
          <span className="tabular-nums">₹4,250</span>
        </div>
        {rows.map(([key, value], index) => (
          <Beat
            key={key}
            at={0.25 + index * 0.22 - index * index * 0.02}
            className="flex justify-between border-t border-[#EEF2F1] py-[7px] text-[13px] last:pb-0"
          >
            <span className="text-teal-mute">{key}</span>
            <span className="font-medium">{value}</span>
          </Beat>
        ))}
      </div>
      <Beat kind="pop" at={1.15} className="flex items-center gap-1.5 rounded-full bg-lime px-2.5 py-1.5 text-xs font-semibold">
        <Check aria-hidden="true" className="size-3.5" />
        Sent automatically · 10:42
      </Beat>
    </>
  );
}

function Reminder() {
  return (
    <>
      <div className={panel}>
        <p className="text-xs font-semibold text-teal-mute">WhatsApp · to Daniel</p>
        <p className="mt-2 text-sm/5">
          Hi Daniel, a gentle reminder that invoice #1031 ($1,280) is due on
          Friday. You can pay here: pay.link/1031
        </p>
      </div>
      <div className="grid w-full grid-cols-3 gap-2">
        {["Day 1", "Day 5"].map((day, index) => (
          <Beat key={day} at={0.3 + index * 0.35} className="rounded-xl bg-white/70 px-3 py-2.5">
            <p className="text-xs text-teal-mute">{day}</p>
            <p className="text-sm font-semibold">Sent</p>
          </Beat>
        ))}
        <Beat kind="pop" at={1.15} className="relative rounded-xl bg-lime px-3 py-2.5">
          <p className="text-xs text-teal">Day 7</p>
          <p className="text-sm font-semibold">Paid</p>
          <CircleCheck aria-hidden="true" className="absolute top-3 right-2.5 size-4" />
        </Beat>
      </div>
    </>
  );
}

function Chat() {
  return (
    <div className="flex w-full flex-col gap-2.5 text-sm/5">
      <Beat at={0.1} className="w-[78%] self-end rounded-2xl bg-teal px-3.5 py-2.5 text-white">
        Are you open on Sunday? Can I pick up at 6?
      </Beat>
      <Beat at={0.8} className="w-[78%] rounded-2xl bg-white px-3.5 py-2.5 shadow-[0_8px_20px_#2e4a5214]">
        Yes! Sunday 9am–10pm. Your pickup is set for 6pm. See you then.
        <span className="mt-1 block text-[11px]/none text-teal-mute">Auto-reply · 3 sec</span>
      </Beat>
      <Beat at={1.5} className="w-[78%] self-end rounded-2xl bg-teal px-3.5 py-2.5 text-white">
        Perfect, thanks!
      </Beat>
    </div>
  );
}

function Lead() {
  const done = [
    { icon: MessageCircle, text: "AI agent replied in 2 min" },
    { icon: ListChecks, text: "Asked quantity, date, budget" },
    { icon: CalendarCheck, text: "Call booked · Tue 11:00" },
  ];
  return (
    <div className={panel}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-[15px] font-semibold">New lead: Ankit Mehra</p>
        <p className="shrink-0 text-xs text-teal-mute">Sat 11:52&nbsp;pm</p>
      </div>
      <p className="mt-2 text-[13px] text-teal-mute">
        Website form · ‘Need 200 custom mugs for an event’
      </p>
      {done.map(({ icon: Icon, text }, index) => (
        <Beat
          key={text}
          at={0.3 + index * 0.4 - index * index * 0.04}
          className="mt-3.5 flex items-center gap-2 text-[13px] font-medium"
        >
          <Icon aria-hidden="true" className="size-4 text-olive" />
          {text}
        </Beat>
      ))}
    </div>
  );
}

function Stock() {
  const row = "grid grid-cols-[1fr_70px_48px] items-center gap-2 rounded-lg px-2.5 py-2 text-left";
  return (
    <>
      <div className={panel}>
        <p className="text-xs font-semibold text-teal-mute">Stock · Google Sheets</p>
        <div className="mt-2 flex flex-col gap-2 text-[13px] font-medium tabular-nums">
          <div className={cn(row, "rounded-none border-b border-[#EEF2F1] font-semibold text-teal-mute")}>
            <span>Item</span>
            <span>In stock</span>
          </div>
          <div className={row}>
            <span>Cold brew pack</span>
            <span>42</span>
            <Beat kind="pop" at={0.35} className="w-fit rounded-full bg-[#EEF2F1] px-2 py-0.5 text-[11px] font-semibold">
              −2
            </Beat>
          </div>
          <div className={cn(row, "bg-[#F3FADF]")}>
            <span>Oat milk 1L</span>
            <span>6</span>
            <Beat kind="pop" at={0.75} className="w-fit rounded-full bg-lime px-2 py-0.5 text-[11px] font-semibold">
              Low
            </Beat>
          </div>
          <div className={row}>
            <span>Paper cups</span>
            <span>380</span>
          </div>
        </div>
      </div>
      <Beat at={1.15} className="flex items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-1.5 text-xs font-semibold">
        <Bell aria-hidden="true" className="size-3.5" />
        Reorder alert sent: Oat milk
      </Beat>
    </>
  );
}

function Summary() {
  const stats = [
    ["38", "orders"],
    ["$3,240", "sales"],
    ["3", "unpaid"],
  ];
  return (
    <>
      <div className={panel}>
        <div className="flex items-baseline justify-between">
          <p className="text-[15px] font-semibold">Today at a glance</p>
          <p className="text-xs text-teal-mute">9:00&nbsp;pm</p>
        </div>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {stats.map(([value, label], index) => (
            <Beat
              key={label}
              at={0.2 + index * 0.14 - index * index * 0.015}
              className="rounded-[10px] bg-wash p-2.5"
            >
              <p className="text-xl font-semibold tracking-[-0.5px] tabular-nums">{value}</p>
              <p className="text-xs text-teal-mute">{label}</p>
            </Beat>
          ))}
        </div>
        <Beat kind="fade" at={0.85} className="mt-2.5 text-[13px]">
          Tomorrow: 2 catering pickups before 11am.
        </Beat>
      </div>
      <p className="text-xs text-teal-mute">Sample figures</p>
    </>
  );
}

function Review() {
  return (
    <>
      <div className={panel}>
        <p className="text-xs font-semibold text-teal-mute">WhatsApp · to Meera · day after delivery</p>
        <p className="mt-2 text-sm/5">
          Hi Meera, hope the cake was a hit! If you have a minute, a quick
          review would mean a lot to us.
        </p>
      </div>
      <Beat at={0.5} className="flex items-center gap-1 rounded-full bg-white/80 px-3 py-2 text-xs font-semibold">
        {[0, 1, 2, 3, 4].map((star) => (
          <Beat key={star} kind="pop" at={0.8 + star * 0.09 - star * star * 0.006}>
            <Star aria-hidden="true" className="size-4 fill-lime text-olive" />
          </Beat>
        ))}
        <span className="ml-1">New Google review</span>
      </Beat>
    </>
  );
}
