import { createFileRoute } from "@tanstack/react-router";
import { Briefcase, Check, Code, FileText, MapPin } from "lucide-react";

import { PageHeader } from "@/components/site/PageHeader";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { BRAND, SERVICES, type ServiceId } from "@/config/siteConfig";
import { serviceBookingMessage } from "@/lib/inquiry";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — BuilDora" },
      {
        name: "description",
        content:
          "Guided Web & App project development in three tiers, an industry internship with Kalpa Supermarket, and ATS-friendly resume & profile building.",
      },
      { property: "og:title", content: "Services — BuilDora" },
      {
        property: "og:description",
        content:
          "Guided project development, an industry technical internship and ATS-friendly resume building for students.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

const ICONS: Record<ServiceId, typeof Code> = {
  "guided-projects": Code,
  internship: Briefcase,
  resume: FileText,
};

function ServicesPage() {
  return (
    <>
      <PageHeader eyebrow="Services" title="Pick your route. We'll guide the build.">
        {BRAND.positioning} — three core offerings for students who want to understand what they
        ship.
      </PageHeader>

      <div className="mx-auto max-w-6xl space-y-5 px-4 py-10 sm:space-y-8 sm:px-5 sm:py-16">
        {SERVICES.map((service, index) => {
          const Icon = ICONS[service.id];
          return (
            <section
              key={service.id}
              id={service.id}
              aria-labelledby={`${service.id}-title`}
              className="surface-card scroll-mt-20 p-5 sm:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="size-6" />
                    </span>
                    <span className="font-display text-sm text-muted-foreground">
                      Service 0{index + 1}
                    </span>
                  </div>
                  <h2 id={`${service.id}-title`} className="mt-5 text-xl font-bold text-balance sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm font-medium text-gold">{service.audience}</p>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{service.summary}</p>
                  <WhatsAppButton
                    size="lg"
                    className="mt-8 w-full sm:w-auto"
                    message={serviceBookingMessage(service.title)}
                    aria-label={`Book ${service.shortTitle} on WhatsApp`}
                  >
                    Book on WhatsApp
                  </WhatsAppButton>
                </div>

                <div>
                  <h3 className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                    {service.optionsLabel}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {service.options.map((option) => (
                      <li
                        key={option.name}
                        className="rounded-xl border border-border bg-background/60 p-4 sm:p-5"
                      >
                        <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                          <Check className="mt-0.5 size-5 shrink-0 text-primary" />
                          <div className="min-w-0">
                            <h4 className="font-semibold text-pretty">{option.name}</h4>
                            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                              {option.description}
                            </p>
                            {option.note && (
                              <p className="mt-3 inline-flex items-center gap-1.5 rounded-2xl bg-gold/10 px-3 py-1 text-xs font-medium text-gold">
                                <MapPin className="size-3.5" />
                                {option.note}
                              </p>
                            )}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
