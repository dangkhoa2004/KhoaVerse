"use client";

import Link from "next/link";
import { useState } from "react";
import { useI18n } from "@/components/I18nProvider";
import { ProjectArt } from "@/components/projects/ProjectArt";
import { ProjectLinks } from "@/components/projects/ProjectLinks";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { TechList } from "@/components/projects/TechList";
import { Reveal } from "@/components/ui/Reveal";
import { projects } from "@/data/projects";
import type { ProjectCategory } from "@/types";

const filters: ("all" | ProjectCategory)[] = ["all", "web", "game"];

export function Projects() {
  const { t, pick } = useI18n();
  const [filter, setFilter] = useState<(typeof filters)[number]>("all");
  const shown = projects.filter((project) => filter === "all" || project.category === filter);

  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 id="projects-title" className="heading">
              {t.projects.title}
            </h2>
            <p className="mt-3 text-lg text-muted">{t.projects.intro}</p>
          </div>
          <div role="group" aria-label={t.projects.filter} className="flex rounded-lg border border-line p-1">
            {filters.map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={filter === id}
                onClick={() => setFilter(id)}
                className="min-h-10 rounded-md px-4 font-medium text-muted transition-colors hover:text-text aria-pressed:bg-raised aria-pressed:text-text"
              >
                {t.projects[id]}
              </button>
            ))}
          </div>
        </div>
        <p role="status" className="sr-only">
          {t.projects.count(shown.length)}
        </p>

        <div className="mt-10 space-y-6">
          {shown.map((project, index) => (
            <Reveal
              as="article"
              key={project.slug}
              index={index}
              className="plate group grid overflow-hidden bg-surface transition-colors duration-300 hover:border-[#4a5a86] lg:grid-cols-2"
            >
              <div className="aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-96 lg:group-even:order-last">
                <div className="size-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                  <ProjectArt kind={project.thumbnail} />
                </div>
              </div>
              <div className="flex flex-col items-start justify-center gap-5 p-6 sm:p-10">
                <StatusBadge status={project.status} />
                <div>
                  <h3 className="font-display text-3xl font-semibold [font-stretch:110%] sm:text-4xl">{project.name}</h3>
                  <p className="mt-3 max-w-prose text-lg text-muted">{pick(project.summary)}</p>
                </div>
                <TechList items={project.tech} />
                <div className="mt-1 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <Link href={`/projects/${project.slug}`} className="btn btn-secondary">
                    {t.projects.details}
                    <span className="sr-only"> {project.name}</span>
                  </Link>
                  <ProjectLinks project={project} />
                </div>
              </div>
            </Reveal>
          ))}
          {shown.length === 0 && <p className="py-16 text-center text-muted">{t.projects.empty}</p>}
        </div>
      </div>
    </section>
  );
}
