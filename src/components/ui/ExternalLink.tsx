"use client";

import type { ReactNode } from "react";
import { useI18n } from "@/components/I18nProvider";

export function ExternalLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const { t } = useI18n();
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> ({t.projects.newTab})</span>
    </a>
  );
}
