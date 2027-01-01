import type { VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { ArrowRight, CalendarCheck } from "lucide-react";
import type { ComponentProps } from "react";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";

type ButtonLinkProps = ComponentProps<"a"> &
  VariantProps<typeof buttonVariants>;

/** A link that looks like a button. External links open in a new tab. */
export function ButtonLink({
  variant = "brand",
  size = "pill",
  className,
  href,
  children,
  ...props
}: ButtonLinkProps) {
  const external = href?.startsWith("http");
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

export function NudgeArrow({ className }: { className?: string }) {
  return (
    <ArrowRight
      aria-hidden="true"
      className={cn(
        "size-4 transition-[translate] duration-200 ease-out group-hover/button:translate-x-0.5",
        className,
      )}
    />
  );
}

export function BookCallLink({
  arrow = false,
  ...props
}: Omit<ButtonLinkProps, "href" | "children"> & { arrow?: boolean }) {
  return (
    <ButtonLink href={site.bookingUrl} {...props}>
      <CalendarCheck aria-hidden="true" className="text-lime" />
      Book a free call
      {arrow && <NudgeArrow />}
    </ButtonLink>
  );
}
