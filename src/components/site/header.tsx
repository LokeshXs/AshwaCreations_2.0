"use client";

import { cn } from "cn";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { navLinks, site } from "@/lib/site";
import { ButtonLink, NudgeArrow } from "./button-link";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";

export function Header() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-[max(8px,env(safe-area-inset-top))]">
      <div className="relative mx-auto flex h-16 max-w-[1416px] items-center justify-between pr-1 pl-1 md:px-7">
        {/* The bar stays still; only the surface behind it arrives. */}
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-y-0 -inset-x-1 rounded-full border border-white bg-white/80 shadow-[0_10px_30px_#2e4a521f] backdrop-blur-xl transition-[opacity,scale] duration-300 ease-out motion-reduce:scale-100 md:inset-x-0",
            scrolled ? "opacity-100" : "scale-[0.985] opacity-0",
          )}
        />
        <Link
          href="/"
          aria-label="AshwaCreations home"
          className="relative flex rounded-full focus-ring max-md:pl-2"
        >
          <Logo />
        </Link>

        <nav
          aria-label="Main"
          className="relative hidden lg:block"
          onPointerLeave={() => setHovered(null)}
        >
          <ul className="flex items-center xl:gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onPointerEnter={() => setHovered(link.href)}
                  className="relative block rounded-full px-3 py-2 text-[15px] font-medium focus-ring xl:px-4"
                >
                  {hovered === link.href && (
                    <motion.span
                      aria-hidden="true"
                      layoutId="nav-hover"
                      className="absolute inset-0 rounded-full bg-teal/8"
                      transition={{ type: "spring", duration: 0.3, bounce: 0 }}
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ButtonLink
          href={site.bookingUrl}
          variant="ink"
          size="pill-sm"
          className="relative max-lg:hidden"
        >
          Book a free call
          <NudgeArrow className="text-lime" />
        </ButtonLink>
        <MobileMenu />
      </div>
    </header>
  );
}
