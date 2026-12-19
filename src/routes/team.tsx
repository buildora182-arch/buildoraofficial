import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Users } from "lucide-react";

import { PageHeader } from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";
import { TEAM } from "@/config/siteConfig";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Team — BuilDora" },
      {
        name: "description",
        content:
          "Meet the BuilDora co-founders: Shree Harsha H L, Technical Lead, and Sujanesh N G, Operations Lead.",
      },
      { property: "og:title", content: "Team — BuilDora" },
      {
        property: "og:description",
        content: "The student founders guiding your Web & App builds at BuilDora.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TeamPage,
});

function TeamPage() {
  return (
    <>
      <PageHeader eyebrow="Team" title="The crew behind the compass">
        A small, hands-on team of students who build, mentor and keep every project on course.
      </PageHeader>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-5 sm:py-16">
        <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
          {TEAM.founders.map((founder) => (
            <article key={founder.name} className="surface-card p-6 sm:p-8">
              <div
                className="flex size-20 items-center justify-center rounded-2xl bg-linear-to-br from-primary/25 to-gold/25 font-display text-2xl font-bold text-foreground ring-1 ring-primary/40"
                aria-hidden="true"
              >
                {founder.initials}
              </div>
              <h2 className="mt-6 text-2xl font-bold">{founder.name}</h2>
              <p className="mt-1 font-medium text-gold">{founder.role}</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">{founder.focus}</p>
            </article>
          ))}
        </div>

        <div className="surface-card mt-5 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 p-5 sm:mt-6 sm:gap-5 sm:p-6">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Users className="size-6" />
          </span>
          <div className="min-w-0">
            <p className="font-display text-xl font-bold sm:text-2xl">
              +{TEAM.associates.count} {TEAM.associates.label}
            </p>
            <p className="text-sm text-muted-foreground">
              Supporting development and mentorship behind the scenes.
            </p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Button asChild variant="gold" size="lg" className="w-full sm:w-auto">
            <Link to="/contact">
              Talk to the team <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </>
  );
}
