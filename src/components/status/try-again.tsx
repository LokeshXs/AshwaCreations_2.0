"use client";

import { cn } from "cn";
import { Loader, RotateCw } from "lucide-react";
import { useEffect, useRef, useState, useTransition } from "react";
import { buttonVariants } from "@/components/ui/button";

/** Long enough to see that the press did something, even if it fails at once. */
const MIN_WAIT = 400;

/** When a retry fails, the error page mounts afresh. This tells it so. */
let retried = false;

export function useRetryFailed() {
  return useState(() => retried)[0];
}

export function TryAgain({ onRetry }: { onRetry: () => void }) {
  const [trying, startTrying] = useTransition();
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!retried) return;
    retried = false;
    button.current?.focus({ preventScroll: true });
  }, []);

  return (
    <button
      ref={button}
      type="button"
      // Not `disabled`: that would drop keyboard focus while it works.
      aria-disabled={trying}
      onClick={() => {
        if (trying) return;
        startTrying(async () => {
          await new Promise((resolve) => setTimeout(resolve, MIN_WAIT));
          retried = true;
          onRetry();
        });
      }}
      className={cn(
        buttonVariants({ variant: "brand", size: "pill-lg" }),
        "cursor-pointer max-sm:w-full",
        trying && "cursor-default bg-[#48636C] shadow-none hover:bg-[#48636C] active:scale-100",
      )}
    >
      {trying ? (
        <Loader aria-hidden="true" className="size-[19px] animate-spin text-lime" />
      ) : (
        <RotateCw aria-hidden="true" className="size-[19px] text-lime" />
      )}
      <span aria-live="polite">{trying ? "Trying again…" : "Try again"}</span>
    </button>
  );
}
