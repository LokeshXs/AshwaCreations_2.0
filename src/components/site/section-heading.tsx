import { cn } from "cn";
import type { ReactNode } from "react";

export function SectionHeading({
  title,
  children,
  className,
}: {
  title: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex max-w-[700px] flex-col gap-4", className)}>
      <h2 className="text-[36px]/[40px] font-semibold tracking-[-1.3px] md:text-[48px]/[52px] md:tracking-[-1.8px]">
        {title}
      </h2>
      {children && (
        <p className="max-w-[600px] text-[17px]/[26px] text-teal-mute md:text-lg/7">
          {children}
        </p>
      )}
    </div>
  );
}
