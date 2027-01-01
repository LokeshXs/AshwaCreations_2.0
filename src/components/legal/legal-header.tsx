"use client";

import { cn } from "cn";
import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { legalPages, type LegalPath } from "@/lib/legal";

const paths = Object.keys(legalPages) as LegalPath[];

/** Lives in the layout, so the tab pill slides when you switch documents. */
export function LegalHeader({ updated }: { updated: ReactNode }) {
  const pathname = usePathname();
  const current = paths.find((path) => path === pathname) ?? "/privacy";
  const { title, intro } = legalPages[current];

  return (
    <div className="bg-[linear-gradient(180deg,#CBE3E4_0%,#DDEEEC_30%,#EAF5E3_55%,#F3F9E4_75%,#F7FAF3_100%)] px-4 pt-[108px] pb-9 md:px-10 md:pt-[148px] md:pb-14 xl:px-[72px]">
      <div className="mx-auto flex max-w-[1296px] animate-enter flex-col justify-between gap-7 lg:flex-row lg:items-end lg:gap-12">
        <div className="max-w-[640px] text-[#48636C]">
          <h1 className="text-[44px]/[46px] font-semibold tracking-[-1.6px] text-teal-ink md:text-[68px]/[71px] md:tracking-[-2.7px]">
            {title}
          </h1>
          <p className="mt-3 text-[17px]/[26px] md:mt-4 md:text-xl/[30px]">{intro}</p>
          <p className="mt-3 text-[15px] md:mt-4">Last updated: {updated}</p>
        </div>
        <nav aria-label="Legal pages" className="sm:self-start lg:shrink-0 lg:self-end">
          <ul className="flex gap-1 rounded-full bg-white p-1">
            {paths.map((path) => {
              const active = path === current;
              return (
                <li key={path} className="relative max-sm:flex-1">
                  {active && (
                    <motion.span
                      layoutId="legal-tab"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-teal"
                      transition={{ type: "spring", duration: 0.35, bounce: 0 }}
                    />
                  )}
                  <Link
                    href={path}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative flex h-11 items-center justify-center rounded-full px-3 whitespace-nowrap sm:px-[22px] text-[15px] font-semibold focus-ring transition-[color] duration-200",
                      active ? "text-white" : "hover:text-teal-mute",
                    )}
                  >
                    {legalPages[path].tab}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
