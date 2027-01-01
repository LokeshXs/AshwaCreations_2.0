import {
  CalendarCheck,
  ChevronRight,
  House,
  KeyRound,
  MapPin,
  MessageCircle,
} from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/site/button-link";
import { BotFilm } from "@/components/site/film";
import { enterAfter } from "@/lib/enter";
import { site } from "@/lib/site";

const facts = [
  { icon: MapPin, text: "Agencies in India" },
  { icon: House, text: "Flats, houses and villas" },
  { icon: KeyRound, text: "Sale and rent" },
];

export function BotHero() {
  return (
    <section className="bg-[linear-gradient(180deg,#CBE3E4_0%,#DDEEEC_30%,#EAF5E3_55%,#F3F9E4_75%,#F7FAF3_100%)] px-4 pt-[102px] pb-16 md:px-10 md:pt-[148px] md:pb-[120px]">
      <div className="mx-auto flex max-w-[1100px] flex-col items-center text-center">
        <nav aria-label="Breadcrumb" className="animate-enter-fade text-sm">
          <ol className="flex items-center gap-2">
            <li>
              <Link
                href="/#solutions"
                className="rounded-sm text-teal-mute focus-ring transition-[color] duration-150 hover:text-teal-ink"
              >
                Solutions
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3.5 text-teal-mute" />
            </li>
            <li aria-current="page" className="font-semibold">
              Real Estate Enquiry Bot
            </li>
          </ol>
        </nav>

        <h1
          className="mt-5 animate-enter text-[clamp(36px,10.8vw,42px)]/[1.05] font-semibold tracking-[-1.6px] md:mt-6 md:text-[56px]/[59px] md:tracking-[-2.3px] lg:text-[64px]/[67px] lg:tracking-[-2.6px]"
          style={enterAfter(0, 20)}
        >
          Every property enquiry <br className="max-md:hidden" />
          answered. Even at 11&nbsp;pm.
        </h1>
        <p
          className="mt-5 max-w-[620px] animate-enter text-[17px]/[26px] text-teal-mute md:mt-6 md:text-[19px]/[29px]"
          style={enterAfter(110, 14)}
        >
          A WhatsApp assistant for real estate agencies. It answers clients from
          your own listings in English, Hindi or Hinglish, saves every lead, and
          brings in your agent when a person is needed.
        </p>
        <div
          className="mt-7 flex w-full animate-enter flex-col gap-3 sm:w-auto sm:flex-row md:mt-8"
          style={enterAfter(190, 10)}
        >
          <ButtonLink href={site.bookingUrl} size="pill-lg" className="h-[52px] px-6 text-base">
            <CalendarCheck aria-hidden="true" className="text-lime" />
            Become a pilot agency
          </ButtonLink>
          <ButtonLink
            href="#what-it-does"
            variant="paper"
            size="pill-lg"
            className="h-[52px] border-white px-6 text-base shadow-[0_8px_20px_#2e4a5214]"
          >
            <MessageCircle aria-hidden="true" />
            See what it does
          </ButtonLink>
        </div>
        <ul
          className="mt-7 flex animate-enter-fade flex-wrap justify-center gap-x-5 gap-y-2.5 text-sm font-medium text-teal-mute md:mt-9"
          style={enterAfter(250)}
        >
          {facts.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-2">
              <Icon aria-hidden="true" className="size-[15px] text-olive" />
              {text}
            </li>
          ))}
        </ul>
      </div>

      <div
        className="mx-auto mt-9 max-w-[1200px] animate-enter md:mt-16"
        style={enterAfter(300, 32)}
      >
        <BotFilm />
        {/* The film shows a booked visit; version 1 hands visits to an agent. */}
        <p className="mt-5 text-center text-sm text-teal-mute">
          In the first version, your agent confirms visits.
        </p>
      </div>
    </section>
  );
}
