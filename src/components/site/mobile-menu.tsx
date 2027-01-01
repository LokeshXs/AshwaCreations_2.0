"use client";

import { Dialog } from "@base-ui/react/dialog";
import { ArrowRight, Building2, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { botPath, navLinks } from "@/lib/site";
import { BookCallLink } from "./button-link";
import { Logo } from "./logo";

const roundButton =
  "relative grid size-11 place-items-center rounded-full bg-teal-ink text-white focus-ring transition-[scale] duration-160 ease-out active:scale-[0.95]";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger aria-label="Open menu" className={`${roundButton} lg:hidden`}>
        <Menu aria-hidden="true" className="size-5" />
      </Dialog.Trigger>
      <Dialog.Portal>
        {/* One surface, one entrance: the links arrive with the panel. */}
        <Dialog.Popup className="fixed inset-0 z-50 flex flex-col overflow-y-auto overscroll-contain bg-linear-to-b from-[#CBE3E4] via-[#EAF5E3] via-55% to-mist px-4 pt-[max(14px,env(safe-area-inset-top))] pb-[max(28px,env(safe-area-inset-bottom))] outline-none transition-[opacity,translate] duration-300 ease-drawer data-ending-style:-translate-y-4 data-ending-style:opacity-0 data-ending-style:duration-200 data-starting-style:-translate-y-4 data-starting-style:opacity-0 motion-reduce:data-ending-style:translate-y-0 motion-reduce:data-starting-style:translate-y-0 lg:hidden">
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          <div className="flex items-center justify-between">
            <Link href="/" onClick={close} aria-label="AshwaCreations home" className="flex rounded-full focus-ring">
              <Logo />
            </Link>
            <Dialog.Close aria-label="Close menu" className={roundButton}>
              <X aria-hidden="true" className="size-5" />
            </Dialog.Close>
          </div>

          <nav aria-label="Main" className="mt-[30px]">
            <ul>
              {navLinks.map((link) => (
                <li key={link.href} className="border-b border-teal/10">
                  <Link
                    href={link.href}
                    onClick={close}
                    className="flex h-[61px] items-center justify-between rounded-lg text-2xl font-semibold tracking-[-0.6px] focus-ring active:text-teal-mute"
                  >
                    {link.label}
                    <ArrowRight aria-hidden="true" className="size-[18px] text-teal-mute" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto flex flex-col gap-3 pt-10">
            <Link
              href={botPath}
              onClick={close}
              className="mb-4 flex items-center gap-3.5 rounded-[18px] bg-white/70 p-3.5 focus-ring"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-lime">
                <Building2 aria-hidden="true" className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">Real Estate Enquiry Bot</span>
                <span className="block text-sm text-teal-mute">New, for agencies in India</span>
              </span>
              <ArrowRight aria-hidden="true" className="size-[18px]" />
            </Link>
            <BookCallLink size="pill-lg" />
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
