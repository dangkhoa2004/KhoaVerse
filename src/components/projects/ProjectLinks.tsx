"use client";

import { ExternalLink as ExternalIcon } from "lucide-react";
import { useI18n } from "@/components/I18nProvider";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { LockedButton } from "@/components/ui/LockedButton";
import { ExternalLink } from "@/components/ui/ExternalLink";
import type { Project } from "@/types";

/** Có URL thật thì là liên kết. Chưa có thì là nút khóa, nhấn vào sẽ báo lý do. */
export function ProjectLinks({ project }: { project: Project }) {
  const { t } = useI18n();
  return (
    <>
      {project.sourceUrl ? (
        <ExternalLink href={project.sourceUrl} className="text-link">
          <BrandIcon name="github" />
          {t.projects.source}
          <span className="sr-only"> {project.name}</span>
        </ExternalLink>
      ) : (
        <LockedButton label={t.projects.source} reason={t.projects.sourceLocked} context={project.name} />
      )}
      {project.liveDemo ? (
        <ExternalLink href={project.liveDemo} className="text-link">
          <ExternalIcon size={18} aria-hidden="true" />
          {t.projects.demo}
          <span className="sr-only"> {project.name}</span>
        </ExternalLink>
      ) : (
        project.category === "web" && <LockedButton label={t.projects.demo} reason={t.projects.demoLocked} context={project.name} />
      )}
    </>
  );
}
