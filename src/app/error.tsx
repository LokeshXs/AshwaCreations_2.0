"use client";

import { cn } from "cn";
import { CircleCheck, CircleDashed, RotateCw, TriangleAlert } from "lucide-react";
import { useEffect } from "react";
import { StatusHero } from "@/components/status/status-hero";
import { Line, lines, StepCard } from "@/components/status/step-card";
import { TryAgain, useRetryFailed } from "@/components/status/try-again";
import { errorReference } from "@/lib/error-reference";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const still = useRetryFailed();
  const reference = errorReference(error);

  return (
    <>
      <title>Something broke | AshwaCreations</title>
      <StatusHero
        still={still}
        title={<>Something broke <br className="sm:hidden" />on our side.</>}
        intro="It isn’t anything you did. Please try loading the page again."
        actions={<TryAgain onRetry={retry} />}
      >
        <div className="relative xl:flex xl:h-[300px] xl:justify-center xl:pt-[124px]">
          <StepCard
            tone="done"
            label="Start"
            title="You opened the page"
            detail="ashwacreations.com"
            icon={CircleCheck}
            className="xl:w-[300px]"
          />
          <svg aria-hidden="true" width="60" height="112" className={cn(lines, "shrink-0 max-xl:hidden")}>
            <Line d="M0 56H60" delay={500} />
          </svg>
          <span aria-hidden="true" className="mx-auto block h-7 w-0.5 bg-lime xl:hidden" />
          <StepCard
            tone="stopped"
            label="Stopped here"
            title="Page didn’t load"
            detail={reference ? <>Reference: <span translate="no">{reference}</span></> : "It stopped partway"}
            icon={TriangleAlert}
            className="xl:w-[300px]"
          />
          <svg aria-hidden="true" width="60" height="112" className={cn(lines, "shrink-0 stroke-[#8FABAF] max-xl:hidden")}>
            <path d="M0 56H60" strokeDasharray="4 4" />
          </svg>
          <StepCard
            tone="missing"
            label="Next"
            title="Page shown"
            detail="Waiting for a retry"
            icon={CircleDashed}
            className="w-[300px] max-xl:hidden"
          />
          {/* The way out: from where it stopped, back to the start. */}
          <div aria-hidden="true" className="absolute top-[58px] left-1/2 h-[62px] w-[372px] -translate-x-[366px] max-xl:hidden">
            <svg width="372" height="62" className={lines}>
              <Line d="M366 62V22A20 20 0 0 0 346 2H26A20 20 0 0 0 6 22V59" delay={700} />
              <path d="M0 52L6 59L12 52" className="animate-enter-fade" style={{ animationDelay: "1100ms" }} />
            </svg>
            <span className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#223B42] px-3 py-1.5 text-[13px]/4 font-semibold text-lime">
              <RotateCw className="size-3.5" />
              Try again
            </span>
          </div>
        </div>
      </StatusHero>
    </>
  );
}
