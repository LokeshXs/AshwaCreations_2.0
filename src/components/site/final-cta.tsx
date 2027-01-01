import { Mail } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { BookCallLink } from "./button-link";
import { Reveal } from "./motion";

export function FinalCta({ title, children }: { title: ReactNode; children: ReactNode }) {
  const contact =
    "flex items-center gap-2 rounded-md focus-ring transition-[color] duration-150 hover:text-teal-ink";
  return (
    <section id="contact" className="scroll-mt-14 bg-white px-4 pt-12 md:px-10 xl:px-[72px]">
      <div className="mx-auto max-w-[1296px] rounded-[28px] bg-[linear-gradient(180deg,#CBE3E4_0%,#DDEEEC_35%,#EAF5E3_70%,#F3F9E4_100%)] px-5 py-14 md:rounded-[36px] md:px-16 md:pt-28 md:pb-[104px]">
        <Reveal className="flex flex-col items-center text-center">
          <h2 className="text-[38px]/[40px] font-semibold tracking-[-1.5px] md:text-[52px]/[56px] md:tracking-[-2px] lg:text-[64px]/[67px] lg:tracking-[-2.6px]">
            {title}
          </h2>
          <p className="mt-5 max-w-[560px] text-[17px]/[26px] text-teal-mute md:mt-6 md:text-[19px]/[29px]">
            {children}
          </p>
          <div className="mt-8 flex w-full flex-col sm:w-auto md:mt-9">
            <BookCallLink size="pill-lg" className="h-[52px] px-[26px] text-base" />
          </div>
          <div className="mt-7 text-[15px] font-medium text-teal-mute md:mt-8">
            <a href={`mailto:${site.email}`} className={contact}>
              <Mail aria-hidden="true" className="size-4" />
              {site.email}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
