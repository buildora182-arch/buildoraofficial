import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Briefcase,
  Code,
  FileText,
  GraduationCap,
  Rocket,
  ShieldCheck,
} from "lucide-react";

import { ConstellationBackground } from "@/components/site/ConstellationBackground";
import { Button } from "@/components/ui/button";
import { BRAND, SERVICES, type ServiceId } from "@/config/siteConfig";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BuilDora — Explore. Build. Launch." },
      {
        name: "description",
        content:
          "BuilDora is a student-led tech startup offering technical mentorship, prototyping and guided development for Web & App projects, internships and resumes.",
      },
      { property: "og:title", content: "BuilDora — Explore. Build. Launch." },
      {
        property: "og:description",
        content:
          "Your technical companion for building real-world Web & App projects, career readiness, and industry experience.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const WHY = [
  {
    icon: GraduationCap,
    title: "Built by Students, for Students",
    text: "We are BCA, B.Tech & Engineering students ourselves, so we know your syllabus, deadlines and viva pressure.",
  },
  {
    icon: Rocket,
    title: "Real-World Web & App Focus",
    text: "Every project is built the way working products are: real stacks, clean code and something you can actually run.",
  },
  {
    icon: ShieldCheck,
    title: "Academic-Safe & Hands-On Guidance",
    text: "You build and understand your own work. We mentor, prototype with you and explain every line.",
  },
];

const SERVICE_ICONS: Record<ServiceId, typeof Code> = {
  "guided-projects": Code,
  internship: Briefcase,
  resume: FileText,
};

function Index() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-border">
        <ConstellationBackground />
        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-5 sm:py-28 lg:py-40">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-1.5 text-xs font-medium tracking-wide text-muted-foreground">
            <span className="size-1.5 rounded-full bg-gold" />
            Student-led tech startup
          </p>
          <h1 className="mt-5 text-[clamp(2.5rem,13vw,3.5rem)] leading-[1.05] font-bold sm:text-7xl lg:text-8xl">
            Explore. Build.{" "}
            <span className="bg-linear-to-r from-primary to-gold bg-clip-text text-transparent">
              Launch.
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-base text-muted-foreground sm:text-xl">
            {BRAND.subtitle}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row">
            <Button asChild variant="gold" size="lg">
              <Link to="/services">
                Explore Services <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-primary/50 text-primary">
              <Link to="/projects">View Sample Projects</Link>
            </Button>
          </div>
          <p className="mt-10 text-sm text-muted-foreground">
            {BRAND.positioning} — for BCA, B.Tech and engineering students.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-5 sm:py-20">
        <h2 className="text-2xl font-bold sm:text-4xl">Why BuilDora?</h2>
        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {WHY.map(({ icon: Icon, title, text }) => (
            <article key={title} className="surface-card p-5 sm:p-6">
              <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-6" />
              </span>
              <h3 className="mt-5 text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-card/30">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-5 sm:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] text-gold uppercase">
                Core services
              </p>
              <h2 className="mt-3 text-2xl font-bold sm:text-4xl">Three routes to launch</h2>
            </div>
            <Link
              to="/services"
              className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              See all details <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {SERVICES.map((service, index) => {
              const Icon = SERVICE_ICONS[service.id];
              return (
                <Link key={service.id} to="/services" hash={service.id} className="surface-card group block p-5 sm:p-6">
                  <div className="flex items-center justify-between">
                    <Icon className="size-7 text-primary" />
                    <span className="font-display text-sm text-muted-foreground">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold">{service.shortTitle}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {service.summary}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-gold">
                    Learn more
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-5 sm:py-20">
        <div className="surface-card relative overflow-hidden p-6 sm:p-12">
          <div className="absolute -top-24 -right-24 size-64 rounded-full bg-gold/15 blur-3xl" aria-hidden="true" />
          <h2 className="relative max-w-xl text-2xl font-bold sm:text-4xl">
            Ready to start your next build?
          </h2>
          <p className="relative mt-3 max-w-xl text-muted-foreground">
            Tell us what you are working on and we will reply on WhatsApp with the next steps.
          </p>
          <Button asChild variant="gold" size="lg" className="relative mt-8 w-full sm:w-auto">
            <Link to="/contact">
              Start an inquiry <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
