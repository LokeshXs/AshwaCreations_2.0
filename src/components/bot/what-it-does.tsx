import { cn } from "cn";
import { AlarmClock, ArrowRight, BellRing, House, Phone, Search } from "lucide-react";
import type { ReactNode } from "react";
import { Beat, Reveal, Scene } from "@/components/site/motion";
import { SectionHeading } from "@/components/site/section-heading";

export function WhatItDoes() {
  return (
    <section
      id="what-it-does"
      className="scroll-mt-4 bg-white px-4 py-[72px] md:px-10 md:pt-[120px] md:pb-32 xl:px-[72px]"
    >
      <div className="mx-auto max-w-[1296px]">
        <Reveal>
          <SectionHeading
            title={<>It does the first reply, <br className="max-sm:hidden" />so your agents do the closing.</>}
          >
            Four jobs, done the same way every time, on a WhatsApp number set up
            just for your agency.
          </SectionHeading>
        </Reveal>
        <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-4 md:mt-14 md:gap-6 lg:grid-cols-5">
          <Job
            className="lg:col-span-3"
            tint="from-[#D3E9E8] to-[#EEF6EC]"
            title="Answers from your listings, and only those"
            description="Price, size, floor, furnishing, parking. If a detail isn’t in your sheet, it says so and offers your agent. It never guesses."
          >
            <Listings />
          </Job>
          <Job
            className="lg:col-span-2"
            tint="from-[#E3F2C9] to-[#F5F9EA]"
            title="Asks what the client needs"
            description="Area, budget and bedrooms. If nothing matches, it says so and suggests the closest homes, up to 10% over budget."
          >
            <Needs />
          </Job>
          <Job
            className="lg:col-span-2"
            tint="from-[#D8E8E4] to-[#EEF4F2]"
            title="Saves every lead"
            description="Name, number, what they want and the homes they asked about. When a client comes back, it remembers and checks if anything changed."
          >
            <Lead />
          </Job>
          <Job
            className="lg:col-span-3"
            tint="from-[#E6F0D4] to-[#F3F8EE]"
            title="Brings in your agent at the right moment"
            description="Visits, price talks, loan questions, or a client who asks for a person. Your agent gets a WhatsApp alert with everything they need to call back."
          >
            <Alert />
          </Job>
        </div>
      </div>
    </section>
  );
}

function Job({
  title,
  description,
  tint,
  className,
  children,
}: {
  title: string;
  description: string;
  tint: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <article className={cn("overflow-hidden rounded-[28px] border bg-white", className)}>
      <Scene
        className={cn(
          "flex min-h-[190px] flex-col items-center justify-center gap-2.5 bg-linear-to-b p-5 py-7 md:min-h-[300px] md:p-7",
          tint,
        )}
      >
        {children}
      </Scene>
      <div className="p-5 pb-6 md:px-7 md:pt-6 md:pb-7">
        <h3 className="text-xl font-semibold tracking-[-0.4px]">{title}</h3>
        <p className="mt-2 text-base/6 text-teal-mute">{description}</p>
      </div>
    </article>
  );
}

const panel = "w-full rounded-[14px] bg-white p-4 shadow-[0_10px_26px_#2e4a521a]";
const label = "text-xs font-semibold text-teal-mute";

const listings = [
  ["A-101", "2", "₹48 L"],
  ["A-102", "2", "₹52 L"],
  ["B-210", "3", "₹74 L"],
];

function Listings() {
  const cells = "relative px-2 py-1.5 font-medium first:rounded-l-md last:rounded-r-md";
  return (
    <div className="flex w-full flex-col items-center gap-3 sm:flex-row sm:gap-4">
      <div className={cn(panel, "sm:flex-[1.1]")}>
        <div className="@container">
          <table className="w-full border-separate border-spacing-y-1 text-left text-xs tabular-nums">
            <caption className={cn(label, "pb-1 text-left")}>Your listings sheet</caption>
            <thead className="text-teal-mute">
              <tr>
                {["Code", "BHK", "Price"].map((name) => (
                  <th key={name} scope="col" className="px-2 py-1.5 font-semibold">{name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {listings.map((row, index) => (
                <tr key={row[0]} className="relative">
                  {row.map((cell, column) => (
                    <td key={cell} className={cells}>
                      {/* The bot finds the row, then answers from it. */}
                      {index === 0 && column === 0 && (
                        <Beat
                          kind="wipe"
                          at={0.3}
                          className="absolute inset-y-0 left-0 w-[100cqw] origin-left rounded-md bg-[#EDF8D0]"
                        />
                      )}
                      <span className="relative">{cell}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <Beat kind="fade" at={0.65} className="shrink-0 max-sm:rotate-90">
        <ArrowRight aria-hidden="true" className="size-5 text-olive" />
      </Beat>
      <Beat at={0.85} className={cn(panel, "sm:flex-1")}>
        <p className={label}>Bot reply</p>
        <p className="mt-2 text-[13px]/[19px]">
          A-101 is a 2BHK in Baner for ₹48&nbsp;lakh, 950&nbsp;sq&nbsp;ft on the 4th floor.
          Want photos?
        </p>
      </Beat>
    </div>
  );
}

const needs = [
  ["Area", "Baner"],
  ["Budget", "Up to ₹50 lakh"],
  ["Bedrooms", "2BHK"],
  ["For", "Sale"],
];

function Needs() {
  return (
    <div className={panel}>
      <p className={cn(label, "pb-2")}>Looking for</p>
      <dl className="text-[13px]">
        {needs.map(([name, value], index) => (
          <div key={name} className="flex justify-between border-t border-[#EEF2F1] py-[7px] last:pb-0">
            <dt className="text-teal-mute">{name}</dt>
            <dd className="font-semibold">
              <Beat at={0.25 + index * 0.28 - index * index * 0.025}>{value}</Beat>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

const details = [
  { icon: Phone, text: "+91 98xxx xxx12" },
  { icon: Search, text: "2BHK, Baner, up to ₹50 lakh" },
  { icon: House, text: "Asked about A-101, A-102" },
];

function Lead() {
  return (
    <div className={panel}>
      <div className="flex items-center justify-between">
        <p className="text-[15px] font-semibold">Rahul Verma</p>
        <Beat kind="pop" at={1} className="rounded-full bg-lime px-2 py-[3px] text-[11px] font-semibold">
          New lead
        </Beat>
      </div>
      <ul className="text-[13px]">
        {details.map(({ icon: Icon, text }, index) => (
          <li key={text}>
            <Beat at={0.2 + index * 0.22 - index * index * 0.02} className="mt-2 flex items-center gap-2">
              <Icon aria-hidden="true" className="size-3.5 shrink-0 text-olive" />
              {text}
            </Beat>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Alert() {
  return (
    <>
      <Beat at={0.2} className="w-full max-w-[420px] rounded-[18px] bg-teal p-[18px] text-white shadow-[0_16px_36px_#2e4a5240]">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <BellRing aria-hidden="true" className="size-4 shrink-0 text-lime" />
          Agent alert · visit request
        </p>
        <p className="mt-2.5 text-[13px]/5 text-white/85">
          Rahul Verma, +91&nbsp;98xxx&nbsp;xxx12 <br />
          Wants: 2BHK in Baner, up to ₹50&nbsp;lakh <br />
          Asked to visit A-101 tomorrow
        </p>
      </Beat>
      <Beat kind="fade" at={0.7} className="flex max-w-[420px] gap-1.5 text-xs/4 text-teal-mute">
        <AlarmClock aria-hidden="true" className="mt-px size-3.5 shrink-0" />
        Late-night requests reach your agent when office hours start.
      </Beat>
    </>
  );
}
