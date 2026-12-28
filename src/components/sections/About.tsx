"use client";

import { MousePointerClick, Play, UserRound } from "lucide-react";
import Image from "next/image";
import { useI18n } from "@/components/I18nProvider";
import { LogoMark } from "@/components/ui/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/data/profile";

const icons = { user: UserRound, run: Play, feel: MousePointerClick };

export function About() {
  const { t, pick } = useI18n();
  const facts = [
    [t.about.name, profile.name],
    [t.about.role, profile.roles],
    [t.about.education, profile.education],
    [t.about.interests, t.about.interestsValue],
    [t.about.career, pick(profile.career)],
  ] as const;

  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-page">
        <h2 id="about-title" className="heading max-w-3xl">
          {t.about.title}
        </h2>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.35fr_1fr]">
          <Reveal className="plate flex flex-col gap-8 bg-surface p-6 sm:flex-row sm:p-9">
            <div className="plate relative grid aspect-square w-32 shrink-0 self-start place-items-center overflow-hidden bg-raised sm:w-44">
              {profile.avatar ? (
                <Image src={profile.avatar} alt={t.about.avatarAlt} fill sizes="176px" className="object-cover" />
              ) : (
                <LogoMark className="w-3/5" />
              )}
            </div>
            <div className="space-y-4 text-lg">
              {pick(profile.about).map((paragraph, index) => (
                <p key={index} className={index === 0 ? "font-medium" : "text-muted"}>
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal index={1}>
            <h3 className="sr-only">{t.about.facts}</h3>
            <dl className="divide-y divide-line lg:pl-6">
              {facts.map(([term, value]) => (
                <div key={term} className="grid grid-cols-[7rem_1fr] gap-4 py-3.5 first:pt-0">
                  <dt className="text-muted">{term}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <h3 className="heading-sm mt-16">{t.about.approach}</h3>
        <ul className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-3">
          {profile.highlights.map((item, index) => {
            const Icon = icons[item.icon];
            return (
              <Reveal as="li" key={item.icon} index={index} className="flex gap-4">
                <Icon size={24} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <h4 className="font-semibold">{pick(item.title)}</h4>
                  <p className="mt-1 text-muted">{pick(item.body)}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
