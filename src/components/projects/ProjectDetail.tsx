"use client";

import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import { asset } from "@/lib/site";
import Link from "next/link";
import { useI18n } from "@/components/I18nProvider";
import { DecodeText } from "@/components/effects/DecodeText";
import { CodeBackdrop, Parallax } from "@/components/effects/Parallax";
import type { Project } from "@/types";
import { ProjectArt } from "./ProjectArt";
import { ProjectLinks } from "./ProjectLinks";
import { StatusBadge } from "./StatusBadge";
import { TechList } from "./TechList";

export function ProjectDetail({ project }: { project: Project }) {
  const { t, pick } = useI18n();
  const planned = project.status === "planning";
  const hasLinks = Boolean(project.sourceUrl || project.liveDemo);

  return (
    <article className="relative isolate">
      <CodeBackdrop left="{" right="/>" />
      <div className="container-page pb-24 pt-8">
        <Link href="/#projects" className="text-link">
          <ArrowLeft size={18} aria-hidden="true" />
          {t.projects.back}
        </Link>

        <header className="mt-6 grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <StatusBadge status={project.status} />
            <h1 className="mt-3 text-[clamp(2.4rem,5.6vw,4.5rem)] font-bold leading-[1.1] tracking-[-0.02em] [font-stretch:116%]">
              <DecodeText text={project.name} />
            </h1>
            <p className="mt-5 max-w-prose text-lg text-muted">{pick(project.summary)}</p>
          </div>
          <div className="plate relative aspect-[16/10] overflow-clip">
            <Parallax shift={16} className="absolute inset-x-0 -inset-y-5">
              <ProjectArt kind={project.thumbnail} />
            </Parallax>
          </div>
        </header>

        <div className="mt-16 grid gap-14 lg:grid-cols-[1.7fr_1fr]">
          <div className="space-y-14">
            <section aria-labelledby="overview">
              <h2 id="overview" className="heading-sm">
                {t.projects.overview}
              </h2>
              <div className="mt-4 max-w-prose space-y-4 text-lg text-[#c4cee0]">
                {pick(project.overview).map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section aria-labelledby="features">
              <h2 id="features" className="heading-sm">
                {planned ? t.projects.featuresPlanned : t.projects.features}
              </h2>
              <dl className="mt-4 divide-y divide-line border-y border-line">
                {project.features.map((feature) => (
                  <div key={feature.title.vi} className="grid gap-x-6 gap-y-1 py-5 sm:grid-cols-[11rem_1fr]">
                    <dt className="font-semibold">{pick(feature.title)}</dt>
                    <dd className="text-muted">{pick(feature.body)}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>

          <aside className="plate space-y-8 self-start bg-surface p-7">
            <section aria-labelledby="tech">
              <h2 id="tech" className="mb-3 font-semibold">
                {project.techPlanned ? t.projects.techPlanned : t.projects.tech}
              </h2>
              <TechList items={project.tech} />
            </section>
            <section aria-labelledby="links">
              <h2 id="links" className="font-semibold">
                {t.projects.links}
              </h2>
              {!hasLinks && <p className="mt-2 text-muted">{t.projects.noLinks}</p>}
              <div className="mt-1 flex flex-col items-start">
                <ProjectLinks project={project} />
              </div>
            </section>
          </aside>
        </div>

        {project.screenshots && project.screenshots.length > 0 && (
          <section aria-labelledby="screenshots" className="mt-20">
            <h2 id="screenshots" className="heading-sm">
              {t.projects.screenshots}
            </h2>
            <ul className="mt-6 grid gap-5 md:grid-cols-2">
              {project.screenshots.map((shot) => (
                <li key={shot.src} className="first:md:col-span-2">
                  <figure className="screen-3d">
                    <Image
                      src={asset(shot.src)}
                      width={shot.width}
                      height={shot.height}
                      alt={pick(shot.alt)}
                      sizes="(min-width: 768px) 80rem, 100vw"
                      className="w-full rounded-lg border border-line"
                    />
                    <figcaption className="mt-2 text-sm text-muted">{pick(shot.caption)}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </article>
  );
}
