import { cn } from "cn";
import type { ReactNode } from "react";
import { enterAfter } from "@/lib/enter";

export const statusTitle =
  "text-[clamp(36px,11.2vw,44px)]/[1.05] font-semibold tracking-[-1.7px] md:text-[64px]/[67px] md:tracking-[-2.6px] lg:text-[76px]/[80px] lg:tracking-[-3px]";
export const statusIntro =
  "max-w-[640px] text-[17px]/[26px] text-[#48636C] md:text-xl/[30px]";

/** Shared by the 404 and error pages: what happened, what to do, a diagram. */
export function StatusHero({
  title,
  intro,
  actions,
  still = false,
  children,
}: {
  title: ReactNode;
  intro: string;
  actions: ReactNode;
  /** Skip the entrance, for a page that is only coming back. */
  still?: boolean;
  children: ReactNode;
}) {
  return (
    <section className={cn("bg-[linear-gradient(180deg,#CBE3E4_0%,#DDEEEC_30%,#EAF5E3_55%,#F3F9E4_75%,#F7FAF3_100%)] px-4 pt-[116px] pb-14 text-center md:px-10 md:pt-[156px] md:pb-24", still && "no-entrance")}>
      <div className="mx-auto flex max-w-[1000px] flex-col items-center">
        <h1 className={`animate-enter ${statusTitle}`}>{title}</h1>
        <p className={`mt-4 animate-enter md:mt-5 ${statusIntro}`} style={enterAfter(80, 12)}>
          {intro}
        </p>
        <div
          className="mt-9 flex w-full animate-enter flex-col justify-center gap-3 sm:w-auto sm:flex-row md:mt-12"
          style={enterAfter(140, 10)}
        >
          {actions}
        </div>
      </div>
      <div
        className="mx-auto mt-10 max-w-[560px] animate-enter rounded-3xl bg-white p-2 text-left shadow-[0_20px_44px_#2e4a5229,0_4px_12px_#2e4a5214] md:mt-14 xl:max-w-[1200px] xl:rounded-[28px] xl:p-2.5"
        style={enterAfter(200, 24)}
      >
        <div className="rounded-[17px] bg-[linear-gradient(190deg,#1E363D_15%,#2E4A52_90%)] p-4 text-white [--focus-color:white] xl:rounded-[20px] xl:p-0">
          {children}
        </div>
      </div>
    </section>
  );
}
