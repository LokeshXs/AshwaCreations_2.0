import { cn } from "cn";
import { ArrowRight, CalendarCheck, CircleCheck, House, Unlink } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/site/button-link";
import { StatusHero } from "@/components/status/status-hero";
import { Line, lines, StepCard } from "@/components/status/step-card";
import { buttonVariants } from "@/components/ui/button";
import { botPath, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page doesn’t exist. Head back to the homepage or pick another page.",
};

const places = [
  { title: "What we automate", detail: "Orders, invoices, follow-ups and messages", href: "/#automate" },
  { title: "Real Estate Enquiry Bot", detail: "WhatsApp assistant for property agencies", href: botPath },
  { title: "Our work", detail: "GDInvest, Shubham Color and more", href: "/#work" },
];

export default function NotFound() {
  return (
    <StatusHero
      title={<>This page <br className="sm:hidden" />doesn’t exist.</>}
      intro="The link may be old, or the address may have a typo. Head back to the homepage, or pick one of the pages below."
      actions={
        <>
          <Link href="/" className={cn(buttonVariants({ variant: "brand", size: "pill-lg" }))}>
            <House aria-hidden="true" className="size-[19px] text-lime" />
            Go to homepage
          </Link>
          <ButtonLink
            href={site.bookingUrl}
            variant="paper"
            size="pill-lg"
            className="border-white shadow-[0_8px_20px_#2e4a5214]"
          >
            <CalendarCheck aria-hidden="true" className="size-[19px] text-teal" />
            Book a free call
          </ButtonLink>
        </>
      }
    >
      <div className="xl:flex xl:h-[380px] xl:items-center xl:justify-center">
        <StepCard
          tone="done"
          label="Start"
          title="You opened a link"
          detail="ashwacreations.com"
          icon={CircleCheck}
          className="w-[250px] max-xl:hidden"
        />
        <svg aria-hidden="true" width="48" height="2" className={cn(lines, "shrink-0 max-xl:hidden")}>
          <path d="M0 1H48" strokeDasharray="4 4" />
        </svg>
        <StepCard
          tone="missing"
          label="404"
          title="Page not found"
          detail="Moved, renamed or mistyped"
          icon={Unlink}
          className="xl:w-[270px]"
        />
        <svg aria-hidden="true" width="132" height="296" className={cn(lines, "shrink-0 max-xl:hidden")}>
          <Line d="M0 148C66 148 66 44 132 44" delay={550} />
          <Line d="M0 148H132" delay={550} />
          <Line d="M0 148C66 148 66 252 132 252" delay={550} />
        </svg>
        <ul className="flex flex-col gap-3 max-xl:mt-4 max-xl:pl-9 xl:w-[368px] xl:gap-4">
          {places.map(({ title, detail, href }, index) => (
            <li key={href} className="relative">
              {/* Stacked, each branch drops from the card above and turns in. */}
              <svg
                aria-hidden="true"
                className={cn(lines, "absolute bottom-1/2 -left-[18px] h-[calc(100%+12px)] w-[18px] xl:hidden", index === 0 && "h-[calc(50%+16px)]")}
              >
                <path d="M1 0V9999" />
              </svg>
              <span aria-hidden="true" className="absolute top-1/2 -left-[18px] h-px w-[18px] border-t-2 border-lime xl:hidden" />
              <Link
                href={href}
                className={cn(
                  "group focus-ring relative flex min-h-[88px] items-center justify-between gap-3 rounded-2xl border px-5 py-3.5 transition-[background-color,border-color,scale] duration-160 ease-out active:scale-[0.98]",
                  index === 0
                    ? "border-lime bg-lime text-teal-ink hover:border-[#c5ee69] hover:bg-[#c5ee69]"
                    : "border-white/15 bg-white/8 hover:border-white/30 hover:bg-white/12",
                )}
              >
                <span className="min-w-0">
                  <span className="block text-[17px]/[22px] font-semibold">{title}</span>
                  <span className={cn("mt-[5px] block text-[13px]/[18px]", index === 0 ? "text-teal" : "text-[#B9CED0]")}>
                    {detail}
                  </span>
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className={cn(
                    "size-5 shrink-0 transition-[translate] duration-200 ease-out group-hover:translate-x-0.5",
                    index > 0 && "text-lime",
                  )}
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </StatusHero>
  );
}
