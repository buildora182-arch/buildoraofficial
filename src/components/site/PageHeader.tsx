import type { ReactNode } from "react";

import { ConstellationBackground } from "./ConstellationBackground";

export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="relative isolate border-b border-border">
      <ConstellationBackground />
      <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-5 sm:py-24">
        <p className="text-sm font-semibold tracking-[0.2em] text-gold uppercase">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-3xl font-bold text-balance sm:mt-4 sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:mt-5 sm:text-lg">{children}</p>
      </div>
    </section>
  );
}
