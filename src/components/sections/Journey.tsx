"use client";

import { FolderGit2, GraduationCap, Telescope } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/components/I18nProvider";
import { DecodeText } from "@/components/effects/DecodeText";
import { CodeBackdrop } from "@/components/effects/Parallax";
import { Reveal } from "@/components/ui/Reveal";
import { journey } from "@/data/journey";

const icons = { education: GraduationCap, project: FolderGit2, direction: Telescope };

function formatDate(date: string, locale: string) {
  const [year, month] = date.split("-").map(Number);
  return new Intl.DateTimeFormat(locale, { month: "long", year: "numeric", timeZone: "UTC" }).format(Date.UTC(year!, month! - 1, 1));
}

export function Journey() {
  const { t, pick, locale } = useI18n();
  return (
    <section id="journey" aria-labelledby="journey-title" className="section relative isolate border-t border-line bg-[#0b0f1d]/75">
      <CodeBackdrop left="(" right=")" />
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="journey-title" className="heading">
            <DecodeText text={t.journey.title} />
          </h2>
          <p className="mt-3 max-w-sm text-lg text-muted">{t.journey.intro}</p>
        </div>

        <ol className="relative space-y-10 before:absolute before:bottom-6 before:left-[1.4rem] before:top-6 before:w-px before:bg-line">
          <li aria-hidden="true" role="presentation" className="timeline-beam" />
          {journey.map((item, index) => {
            const Icon = icons[item.kind];
            return (
              <Reveal as="li" key={item.id} index={index} className="relative grid grid-cols-[2.8rem_1fr] gap-5">
                <span
                  aria-hidden="true"
                  className={`grid size-[2.8rem] place-items-center rounded-tr-xl rounded-bl-xl border [corner-shape:bevel] ${
                    item.state === "current" ? "border-accent bg-raised text-accent" : "border-line bg-surface text-muted"
                  }`}
                >
                  <Icon size={20} />
                </span>
                <div>
                  <p className="text-sm text-muted">
                    {item.period ?? t.journey.state[item.state]}
                    {item.date && (
                      <>
                        , <time dateTime={item.date}>{formatDate(item.date, locale)}</time>
                      </>
                    )}
                  </p>
                  <h3 className="heading-sm mt-0.5">{pick(item.title)}</h3>
                  {item.subtitle && <p className="font-medium">{pick(item.subtitle)}</p>}
                  <p className="mt-1.5 max-w-prose text-muted">{pick(item.body)}</p>
                  {item.projectSlug && (
                    <Link href={`/projects/${item.projectSlug}`} className="text-link">
                      {t.journey.viewProject}
                      <span className="sr-only">: {pick(item.title)}</span>
                    </Link>
                  )}
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
