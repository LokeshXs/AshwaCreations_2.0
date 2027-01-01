import { cn } from "cn";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

const tones = {
  done: { card: "border border-white/15 bg-white/8", mute: "text-[#B9CED0]", icon: "text-lime" },
  missing: { card: "border-[1.5px] border-dashed border-[#8FABAF]", mute: "text-[#B9CED0]", icon: "text-[#B9CED0]" },
  stopped: { card: "bg-white text-teal-ink", mute: "text-[#48636C]", icon: "text-teal" },
};

/** One step in the diagram of what happened. */
export function StepCard({
  tone,
  label,
  title,
  detail,
  icon: Icon,
  className,
}: {
  tone: keyof typeof tones;
  label: string;
  title: string;
  detail: ReactNode;
  icon: LucideIcon;
  className?: string;
}) {
  const { card, mute, icon } = tones[tone];
  return (
    <div className={cn("flex min-h-[104px] items-center justify-between gap-3 rounded-2xl px-5 py-3 xl:h-28 xl:shrink-0", card, className)}>
      <div className="min-w-0">
        <p className={cn("text-[13px]/[17px] font-semibold", mute)}>{label}</p>
        <p className="mt-[5px] text-[17px]/[22px] font-semibold">{title}</p>
        <p className={cn("mt-[5px] text-[13px]/[18px] break-words", mute)}>{detail}</p>
      </div>
      <Icon aria-hidden="true" className={cn("size-5 shrink-0", icon)} />
    </div>
  );
}

/** A line that draws itself once, after the panel has arrived. */
export function Line({ d, delay }: { d: string; delay: number }) {
  return (
    <path
      d={d}
      pathLength={1}
      strokeDasharray={1}
      className="animate-draw"
      style={{ animationDelay: `${delay}ms` }}
    />
  );
}

export const lines = "fill-none stroke-lime stroke-2 overflow-visible";
