"use client";

import { useI18n } from "@/components/I18nProvider";

export function SkipLink() {
  const { t } = useI18n();
  return (
    <a href="#main" className="btn btn-primary fixed left-4 top-3 z-50 -translate-y-20 focus:translate-y-0">
      {t.skipToContent}
    </a>
  );
}
