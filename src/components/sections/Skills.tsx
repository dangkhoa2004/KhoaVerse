"use client";

import { useI18n } from "@/components/I18nProvider";
import { DecodeText } from "@/components/effects/DecodeText";
import { LanguageMarquee } from "@/components/effects/LanguageMarquee";
import { CodeBackdrop, Parallax } from "@/components/effects/Parallax";
import { Reveal } from "@/components/ui/Reveal";
import { SkillIcon } from "@/components/ui/SkillIcon";
import { skillGroups } from "@/data/skills";
import type { SkillGroupId } from "@/types";

const spans: Record<SkillGroupId, string> = {
  frontend: "lg:col-span-7",
  backend: "lg:col-span-5",
  tools: "lg:col-span-7",
  app: "lg:col-span-5",
  game: "lg:col-span-12",
};

export function Skills() {
  const { t, pick } = useI18n();
  const hasSample = skillGroups.some((group) => group.skills.some((skill) => !skill.confirmed));

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative isolate border-b border-line bg-[#0b0f1d]/75">
      <CodeBackdrop left="[" right="]" />
      <LanguageMarquee />
      <div className="container-page section">
        <h2 id="skills-title" className="heading max-w-3xl">
          <DecodeText text={t.skills.title} />
        </h2>

        <div className="mt-12 grid gap-x-12 gap-y-14 lg:grid-cols-12">
          {skillGroups.map((group, groupIndex) => (
            <Reveal key={group.id} index={groupIndex % 2} className={spans[group.id]}>
              <Parallax shift={groupIndex % 2 ? 30 : 10}>
                <h3 className="heading-sm">{pick(group.title)}</h3>
                <p className="mt-1 text-muted">{pick(group.body)}</p>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="skill flex min-h-14 items-center gap-3 rounded-tr-xl rounded-bl-xl border border-line bg-surface py-2 pl-4 pr-5 font-medium transition duration-200 [corner-shape:bevel] hover:-translate-y-0.5 hover:border-primary hover:bg-raised"
                    >
                      <span className="skill-icon">
                        <SkillIcon name={skill.icon} />
                      </span>
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </Parallax>
            </Reveal>
          ))}
        </div>

        {hasSample && <p className="mt-12 text-sm text-muted">{t.skills.sampleNote}</p>}
      </div>
    </section>
  );
}
