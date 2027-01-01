"use client";

import { Mail } from "lucide-react";
import { Geist } from "next/font/google";
import { useEffect } from "react";
import { Logo } from "@/components/site/logo";
import { statusIntro, statusTitle } from "@/components/status/status-hero";
import { TryAgain } from "@/components/status/try-again";
import { errorReference } from "@/lib/error-reference";
import { site } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

const contactLink =
  "focus-ring flex items-center gap-2 rounded-md transition-[color] duration-150 hover:text-teal-ink";

/** Replaces the whole page, layout included, so it brings its own shell. */
export default function GlobalError({ error }: { error: unknown }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const reference = errorReference(error);

  return (
    <html lang="en" className={`${geistSans.variable} antialiased`}>
      <body>
        <title>The site didn’t load | AshwaCreations</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <main className="flex min-h-dvh flex-col items-center justify-between gap-12 bg-[linear-gradient(180deg,#CBE3E4_0%,#DDEEEC_30%,#EAF5E3_55%,#F3F9E4_75%,#F7FAF3_100%)] px-4 pt-[max(24px,env(safe-area-inset-top))] pb-[max(32px,env(safe-area-inset-bottom))] text-center md:pt-8 md:pb-10">
          {/* A full page load on purpose: the app itself has stopped. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" aria-label="AshwaCreations home" className="focus-ring flex rounded-full">
            <Logo />
          </a>
          <div className="flex w-full animate-enter flex-col items-center">
            <h1 className={statusTitle}>
              The site <br className="sm:hidden" />
              didn’t load.
            </h1>
            <p className={`mt-4 md:mt-5 ${statusIntro}`}>
              Something went wrong on our side. Please try again in a moment.
            </p>
            <div className="mt-9 flex w-full justify-center md:mt-12">
              <TryAgain onRetry={() => window.location.reload()} />
            </div>
            {reference && (
              <p className="mt-5 text-sm text-[#48636C]">
                Error reference: <span translate="no">{reference}</span>
              </p>
            )}
          </div>
          <div className="text-[15px] font-medium text-teal-mute">
            <a href={`mailto:${site.email}`} className={contactLink}>
              <Mail aria-hidden="true" className="size-4" />
              <span translate="no">{site.email}</span>
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
