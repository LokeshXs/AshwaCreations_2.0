import { ArrowRight, CirclePlay } from "lucide-react";
import Link from "next/link";
import { BookCallLink, ButtonLink } from "@/components/site/button-link";
import { Film } from "@/components/site/film";
import { LogoMark } from "@/components/site/logo";
import { enterAfter } from "@/lib/enter";
import { botPath } from "@/lib/site";

export function Hero() {
  return (
    <section className="bg-[linear-gradient(180deg,#CBE3E4_0%,#DDEEEC_30%,#EAF5E3_55%,#F3F9E4_75%,#F7FAF3_100%)] px-4 pt-[107px] pb-16 md:px-10 md:pt-[174px] md:pb-[120px]">
      <div className="mx-auto flex max-w-[1100px] flex-col items-center text-center">
        <Link
          href={botPath}
          className="group inline-flex animate-enter-fade items-center gap-2 rounded-full border border-white bg-white/70 py-1.5 pr-3 pl-1.5 text-[13px] font-medium min-[360px]:whitespace-nowrap sm:gap-2.5 sm:pr-3.5 sm:text-sm focus-ring transition-[background-color] duration-200 hover:bg-white"
        >
          <span className="grid size-[26px] place-items-center rounded-full bg-white">
            <LogoMark className="size-4" />
          </span>
          New: Real Estate Enquiry Bot for agencies
          <ArrowRight
            aria-hidden="true"
            className="size-[15px] text-teal-mute transition-[translate] duration-200 ease-out group-hover:translate-x-0.5"
          />
        </Link>

        <h1
          className="mt-5 animate-enter text-[clamp(42px,12vw,48px)]/none font-semibold tracking-[-1.9px] md:mt-[30px] md:text-[56px]/[59px] md:tracking-[-2.3px] lg:text-[78px]/[81px] lg:tracking-[-3.4px]"
          style={enterAfter(0, 20)}
        >
          We automate the work that{" "}
          <br className="hidden md:block" />
          slows your business down.
        </h1>
        <p
          className="mt-5 max-w-[640px] animate-enter text-[17px]/[26px] text-teal-mute md:mt-7 md:text-xl/[30px]"
          style={enterAfter(110, 14)}
        >
          Orders, invoices, follow-ups and customer replies get done on their
          own, so your team can spend the day on work that needs a person.
        </p>
        <div
          className="mt-7 flex w-full animate-enter flex-col gap-3 sm:w-auto sm:flex-row md:mt-10"
          style={enterAfter(190, 10)}
        >
          <BookCallLink size="pill-lg" />
          {/* The film listens for this link and starts over. */}
          <ButtonLink
            href="#demo"
            variant="paper"
            size="pill-lg"
            className="border-white shadow-[0_8px_20px_#2e4a5214]"
          >
            <CirclePlay aria-hidden="true" className="text-teal" />
            See it in action
          </ButtonLink>
        </div>
        <p
          className="mt-[22px] animate-enter-fade text-sm text-teal-mute"
          style={enterAfter(250)}
        >
          Free 30-minute discovery call. Working with businesses in India and
          worldwide.
        </p>
      </div>
      <div
        id="demo"
        className="mx-auto mt-8 max-w-[1200px] scroll-mt-[88px] animate-enter md:mt-20"
        style={enterAfter(300, 32)}
      >
        <Film
          name="ashwacreations-film-en"
          poster="/videos/ashwacreations-film-poster.jpg"
          label="AshwaCreations film: how we automate the work that slows a business down. 2 minutes 13 seconds, with captions."
          restartHref="#demo"
        />
      </div>
    </section>
  );
}
