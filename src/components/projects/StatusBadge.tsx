"use client";

import { useI18n } from "@/components/I18nProvider";
import type { ProjectStatus } from "@/types";

const dots: Record<ProjectStatus, string> = { live: "bg-accent", development: "bg-secondary", planning: "bg-primary" };

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const { t } = useI18n();
  return (
    <span className="inline-flex items-center gap-2 text-sm text-muted">
      <span className={`size-2 rotate-45 ${dots[status]}`} aria-hidden="true" />
      {t.projects.status[status]}
    </span>
  );
}
