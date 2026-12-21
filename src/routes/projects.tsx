import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";

import { GitHubIcon } from "@/components/site/BrandIcons";
import { PageHeader } from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";
import { PROJECTS } from "@/config/siteConfig";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Sample Projects — BuilDora" },
      {
        name: "description",
        content:
          "Sample Web & App projects built with BuilDora's guidance, each with a live demo and source code on GitHub. ",
      },
      { property: "og:title", content: "Sample Projects — BuilDora" },
      {
        property: "og:description",
        content: "Explore sample Web & App builds with live demos and GitHub source code.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <>
      <PageHeader eyebrow="Projects" title="Sample builds from the expedition log">
        A look at the kind of Web & App projects students build with our guidance. Open the live
        demo, then read the code behind it.
      </PageHeader>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 px-4 py-10 sm:grid-cols-2 sm:gap-6 sm:px-5 sm:py-16 lg:grid-cols-3">
        {PROJECTS.map((project) => (
          <article key={project.title} className="surface-card flex min-w-0 flex-col overflow-hidden">
            <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
              <img
                src={project.thumbnail}
                alt={`${project.title} preview`}
                width={1280}
                height={800}
                loading="lazy"
                className="size-full object-cover"
              />
              <span className="absolute top-3 left-3 rounded-full bg-background/85 px-3 py-1 text-xs font-semibold text-gold">
                {project.type}
              </span>
            </div>
            <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
              <h2 className="text-xl font-semibold">{project.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tech stack">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
              <div className="mt-auto grid gap-3 pt-6">
                <Button asChild className="h-11">
                  <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink /> Live Demo
                  </a>
                </Button>
                <Button asChild variant="outline" className="h-11">
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <GitHubIcon /> View Code on GitHub
                  </a>
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
