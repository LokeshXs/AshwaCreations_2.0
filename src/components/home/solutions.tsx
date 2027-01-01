import { cn } from "cn";
import {
  CodeXml,
  House,
  Languages,
  Puzzle,
  UserCheck,
} from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { buttonVariants } from "@/components/ui/button";
import { NudgeArrow } from "@/components/site/button-link";
import { BotFilm } from "@/components/site/film";
import { Reveal } from "@/components/site/motion";
import { SectionHeading } from "@/components/site/section-heading";
import { botPath, site } from "@/lib/site";

const features = [
  { icon: House, text: "Answers only from your listings, never guesses" },
  { icon: Languages, text: "English, Hindi and Hinglish, 24 hours a day" },
  { icon: UserCheck, text: "Alerts your agent for visits and negotiations" },
];

const recentWork = ["GDInvest", "Shubham Color", "Hello Pet Dreams", "Colors India", "1BeatClub"];

export function Solutions() {
  return (
    <section
      id="solutions"
      className="scroll-mt-4 bg-mist px-4 py-[72px] md:px-10 md:pt-[120px] md:pb-32 xl:px-[72px]"
    >
      <div className="mx-auto max-w-[1296px]">
        <Reveal>
          <SectionHeading
            title={
              <>
                Ready-made, or built <br className="max-sm:hidden" />
                around you.
              </>
            }
          >
            Start with a solution we’ve already built, or have us build software
            that fits the way your business works.
          </SectionHeading>
        </Reveal>

        <div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-center gap-10 rounded-[28px] bg-[linear-gradient(-138deg,#2E4A52_24%,#1B3238_76%)] p-5 pt-7 text-white md:mt-14 md:p-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,716px)] xl:gap-14 xl:p-[52px] xl:pl-14">
          <div>
            <p className="inline-flex items-center gap-1.5 rounded-full border border-lime/35 bg-lime/12 px-3 py-1.5 text-[13px] font-semibold text-lime">
              <span aria-hidden="true" className="size-[7px] rounded-full bg-lime" />
              New · for real estate agencies in India
            </p>
            <h3 className="mt-3.5 text-[34px]/[38px] font-semibold tracking-[-1px] md:text-[38px]/[42px]">
              Real Estate <br />
              Enquiry Bot
            </h3>
            <p className="mt-3.5 max-w-[560px] text-base/[25px] text-white/72">
              Clients ask about homes on WhatsApp. The bot answers from your own
              listings, asks for area, budget and bedrooms, saves the lead and
              brings in your agent when a person is needed.
            </p>
            <ul className="mt-[22px] flex flex-col gap-2.5 text-[15px] font-medium">
              {features.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-2.5">
                  <Icon aria-hidden="true" className="size-[18px] shrink-0 text-lime" />
                  {text}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={`${botPath}#pilot`}
                className={cn(buttonVariants({ variant: "lime", size: "pill" }), "px-[18px] [--focus-color:white]")}
              >
                Try it for your agency
                <NudgeArrow />
              </Link>
              <Link
                href={botPath}
                className={cn(buttonVariants({ variant: "outline-light", size: "pill" }), "px-[18px] [--focus-color:white]")}
              >
                See how it works
              </Link>
            </div>
          </div>

          <div>
            <BotFilm
              className="rounded-[22px] shadow-[0_28px_60px_#0b1a1e66] lg:p-2 [&>div]:rounded-[15px]"
            />
            {/* The film shows a booked visit; version 1 hands visits to an agent. */}
            <p className="mt-4 text-center text-sm text-white/72">
              In the first version, your agent confirms visits.
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:mt-6 md:gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,540px)]">
          <SolutionCard
            id="custom-software"
            icon={<CodeXml aria-hidden="true" className="size-[22px]" />}
            title="Custom software"
            description="Websites, web apps and dashboards, designed and built from scratch, then launched and looked after."
          >
            <p className="text-xs font-semibold text-teal-mute">Recent work</p>
            <ul className="mt-2 flex max-w-[400px] flex-wrap gap-2 text-[13px] font-medium">
              {recentWork.map((name) => (
                <li key={name} translate="no" className="rounded-full bg-wash px-3 py-1.5">
                  {name}
                </li>
              ))}
            </ul>
          </SolutionCard>
          <SolutionCard
            id="custom-solutions"
            icon={<Puzzle aria-hidden="true" className="size-[22px]" />}
            title="Doesn’t fit a box?"
            description="Tell us the problem. We’ll design a tool or automation around how your team actually works."
          >
            <div className="rounded-[14px] bg-wash px-3.5 py-3">
              <p className="text-xs font-semibold text-teal-mute">For example</p>
              <p className="mt-1 text-sm/5">“We copy every order from email into our accounts by hand.”</p>
            </div>
            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/button mt-[22px] inline-flex items-center gap-1.5 rounded-md text-[15px] font-semibold focus-ring"
            >
              Talk it through on a free call
              <NudgeArrow />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </SolutionCard>
        </div>
      </div>
    </section>
  );
}

function SolutionCard({
  id,
  icon,
  title,
  description,
  children,
}: {
  id: string;
  icon: ReactNode;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <div
      id={id}
      className="flex scroll-mt-28 flex-col justify-between gap-6 rounded-[28px] border bg-white p-6 md:px-8 md:py-7"
    >
      <div>
        <div className="flex items-center gap-3.5">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-leaf">{icon}</span>
          <h3 className="text-2xl/7 font-semibold tracking-[-0.6px]">{title}</h3>
        </div>
        <p className="mt-3.5 text-base/6 text-teal-mute">{description}</p>
      </div>
      <div>{children}</div>
    </div>
  );
}
