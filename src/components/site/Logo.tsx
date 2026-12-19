import { cn } from "@/lib/utils";

/** Minimal compass needle sitting between two code brackets. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("size-8", className)} aria-hidden="true">
      <g
        fill="none"
        className="stroke-primary"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 18 5 32l11 14" />
        <path d="M48 18l11 14-11 14" />
      </g>
      <circle cx="32" cy="32" r="13" fill="none" className="stroke-border" strokeWidth="2" />
      <g className="compass-sway">
        <path d="M32 14l5.5 18L32 50l-5.5-18z" className="fill-gold" />
        <path d="M32 14l5.5 18h-11z" className="fill-primary" />
      </g>
      <circle cx="32" cy="32" r="2.4" className="fill-background" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LogoMark />
      <span className="font-display text-xl font-bold tracking-tight text-foreground">
        Buil<span className="text-primary">Dora</span>
      </span>
    </span>
  );
}
