"use client";

import Link from "next/link";
import { useI18n } from "@/components/I18nProvider";
import { CoreFallback } from "@/components/three/CoreFallback";

export function Message({ kind, onRetry }: { kind: "notFound" | "error"; onRetry?: () => void }) {
  const { t } = useI18n();
  const text = t[kind];
  return (
    <div className="container-page grid min-h-[70svh] items-center gap-8 py-16 md:grid-cols-2">
      <div>
        <h1 className="heading">{text.title}</h1>
        <p className="mt-4 text-lg text-muted">{text.body}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {onRetry && (
            <button type="button" onClick={onRetry} className="btn btn-primary">
              {t.error.retry}
            </button>
          )}
          <Link href="/" className={`btn ${onRetry ? "btn-secondary" : "btn-primary"}`}>
            {t.notFound.home}
          </Link>
        </div>
      </div>
      <CoreFallback className="mx-auto w-full max-w-md max-md:order-first max-md:max-w-60" />
    </div>
  );
}
