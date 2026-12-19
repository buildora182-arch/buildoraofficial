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
      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <p className="text-sm font-semibold tracking-[0.2em] text-gold uppercase">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold text-balance sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{children}</p>
      </div>
    </section>
  );
}
