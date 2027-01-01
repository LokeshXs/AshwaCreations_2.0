import { cn } from "cn";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 315 307"
      aria-hidden="true"
      className={cn("fill-teal", className)}
    >
      <path d="M138.20 19.24A30.00 30.00 0 0 1 187.02 48.61L179.37 82.37A41.41 41.41 0 1 1 111.96 41.83ZM292.23 99.82A30.00 30.00 0 0 1 279.40 155.36L244.88 158.49A41.39 41.39 0 1 1 262.58 81.87ZM13.95 140.89A30.02 30.02 0 0 1 57.14 103.54L86.91 121.50A41.35 41.35 0 1 1 27.44 172.94ZM192.79 244.43A41.39 41.39 0 1 1 271.14 237.51L263.30 271.17A30.05 30.05 0 0 1 206.42 276.20ZM95.25 221.26A41.35 41.35 0 1 1 125.98 293.68L91.46 296.72A30.12 30.12 0 0 1 69.08 243.97Z" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span
      translate="no"
      className={cn(
        "group/logo inline-flex items-center gap-2.5 text-[19px] font-semibold tracking-[-0.4px] text-teal-ink",
        className,
      )}
    >
      {/* Five pebbles in a ring: a fifth of a turn lands back on itself. */}
      <LogoMark className="size-[30px] transition-[rotate] duration-500 ease-out group-hover/logo:rotate-72 motion-reduce:transition-none motion-reduce:group-hover/logo:rotate-0" />
      AshwaCreations
    </span>
  );
}
