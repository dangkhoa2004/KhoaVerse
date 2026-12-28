"use client";

import Link from "next/link";
import { useState } from "react";
import { flushSync } from "react-dom";
import { useI18n } from "@/components/I18nProvider";
import { DecodeText } from "@/components/effects/DecodeText";
import { CodeBackdrop, Parallax } from "@/components/effects/Parallax";
import { RollingNumber } from "@/components/effects/RollingNumber";
import { TiltCard } from "@/components/effects/TiltCard";
import { ProjectArt } from "@/components/projects/ProjectArt";
import { ProjectLinks } from "@/components/projects/ProjectLinks";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { TechList } from "@/components/projects/TechList";
import { Reveal } from "@/components/ui/Reveal";
import { projects } from "@/data/projects";
import type { Project, ProjectCategory } from "@/types";

const filters: ("all" | ProjectCategory)[] = ["all", "web", "app", "game"];

export function Projects() {
  const { t, pick } = useI18n();
  const [filter, setFilter] = useState<(typeof filters)[number]>("all");
  /** Card còn ở lại trượt tới chỗ mới, card mới xuất hiện bằng Reveal. */
  const changeFilter = (next: (typeof filters)[number]) => {
    if (next === filter) return;
    if (!document.startViewTransition || document.documentElement.dataset.motion === "off") setFilter(next);
    else document.startViewTransition(() => flushSync(() => setFilter(next)));
  };
  const shown = projects.filter((project) => filter === "all" || project.category === filter);

  return (
    <section id="projects" aria-labelledby="projects-title" className="section relative isolate">
      <CodeBackdrop left="#" right="*" />
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 id="projects-title" className="heading">
              <DecodeText text={t.projects.title} />
            </h2>
            <p className="mt-3 text-lg text-muted">{t.projects.intro}</p>
          </div>
          <div className="flex max-w-full items-center gap-5">
            <span className="font-display text-4xl font-semibold text-primary-soft max-sm:hidden">
              <RollingNumber value={shown.length} />
            </span>
            <div role="group" aria-label={t.projects.filter} className="flex max-w-full overflow-x-auto rounded-lg border border-line bg-bg/70 p-1">
              {filters.map((id) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={filter === id}
                  onClick={() => changeFilter(id)}
                  className="min-h-10 shrink-0 rounded-md px-3.5 sm:px-4 font-medium text-muted transition-colors hover:text-text aria-pressed:bg-raised aria-pressed:text-text"
                >
                  {t.projects[id]}
                </button>
              ))}
            </div>
          </div>
        </div>
        <p role="status" className="sr-only">
          {t.projects.count(shown.length)}
        </p>

        <div className="mt-10 space-y-6">
          {shown
            .filter((project) => project.featured)
            .map((project, index) => (
              <Reveal
                as="article"
                key={project.slug}
                index={index}
                style={{ viewTransitionName: `project-${project.slug}` }}
                className="plate beam group grid overflow-clip bg-surface transition-colors duration-300 hover:border-[#4a5a86] lg:grid-cols-2"
              >
                <div className="relative aspect-[16/10] overflow-clip lg:aspect-auto lg:min-h-96 lg:group-even:order-last">
                  <Art project={project} shift={26} />
                </div>
                <div className="flex flex-col items-start justify-center gap-5 p-6 sm:p-10">
                  <StatusBadge status={project.status} />
                  <div>
                    <h3 className="font-display text-3xl font-semibold [font-stretch:110%] sm:text-4xl">{project.name}</h3>
                    <p className="mt-3 max-w-prose text-lg text-muted">{pick(project.summary)}</p>
                  </div>
                  <TechList items={project.tech} />
                  <div className="mt-1 flex flex-wrap items-center gap-x-6 gap-y-2">
                    <DetailLink project={project} label={t.projects.details} />
                    <ProjectLinks project={project} />
                  </div>
                </div>
              </Reveal>
            ))}
        </div>

        <ul className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {shown
            .filter((project) => !project.featured)
            .map((project, index) => (
              <Reveal as="li" key={project.slug} index={index % 3} style={{ viewTransitionName: `project-${project.slug}` }}>
                <TiltCard className="plate beam group flex flex-col overflow-clip bg-surface">
                  <div className="relative aspect-[16/9] overflow-clip">
                    <Art project={project} shift={14} />
                  </div>
                  <div className="flex grow flex-col items-start gap-4 p-6">
                    <StatusBadge status={project.status} />
                    <div className="grow">
                      <h3 className="heading-sm">{project.name}</h3>
                      <p className="mt-2 text-muted">{pick(project.summary)}</p>
                    </div>
                    <TechList items={project.tech.slice(0, 4)} />
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                      <DetailLink project={project} label={t.projects.details} />
                      <ProjectLinks project={project} />
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
        </ul>
        {shown.length === 0 && <p className="py-16 text-center text-muted">{t.projects.empty}</p>}
      </div>
    </section>
  );
}

/** Thumbnail trôi chậm hơn card khi cuộn, nên được vẽ cao hơn khung một chút. */
function Art({ project, shift }: { project: Project; shift: number }) {
  return (
    <Parallax shift={shift} className="absolute inset-x-0 -inset-y-7">
      <div className="size-full transition-transform duration-500 ease-out group-hover:scale-[1.04]">
        <ProjectArt kind={project.thumbnail} />
      </div>
    </Parallax>
  );
}

function DetailLink({ project, label }: { project: Project; label: string }) {
  return (
    <Link href={`/projects/${project.slug}`} className="btn btn-secondary">
      {label}
      <span className="sr-only"> {project.name}</span>
    </Link>
  );
}
