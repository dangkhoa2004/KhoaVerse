"use client";

import { ExternalLink as ExternalIcon } from "lucide-react";
import { useI18n } from "@/components/I18nProvider";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { ExternalLink } from "@/components/ui/ExternalLink";
import type { Project } from "@/types";

/** Chỉ hiện nút khi có URL thật. */
export function ProjectLinks({ project }: { project: Project }) {
  const { t } = useI18n();
  return (
    <>
      {project.sourceUrl && (
        <ExternalLink href={project.sourceUrl} className="text-link">
          <BrandIcon name="github" />
          {t.projects.source}
          <span className="sr-only"> {project.name}</span>
        </ExternalLink>
      )}
      {project.liveDemo && (
        <ExternalLink href={project.liveDemo} className="text-link">
          <ExternalIcon size={18} aria-hidden="true" />
          {t.projects.demo}
          <span className="sr-only"> {project.name}</span>
        </ExternalLink>
      )}
    </>
  );
}
