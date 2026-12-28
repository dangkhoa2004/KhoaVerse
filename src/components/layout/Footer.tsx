"use client";

import { ArrowUp } from "lucide-react";
import { useI18n } from "@/components/I18nProvider";
import { InstallButton } from "@/components/Pwa";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Logo } from "@/components/ui/Logo";
import { scrollToTarget } from "@/lib/scroll";
import { profile } from "@/data/profile";

export function Footer({ year }: { year: number }) {
  const { t } = useI18n();
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-8 py-10 md:flex-row md:items-end md:justify-between">
        <div>
          <Logo />
          <p className="mt-3 text-muted">{profile.tagline}</p>
          <p className="mt-1 text-sm text-muted">
            © {year} {profile.name}. {t.footer.rights}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6">
          <ExternalLink href={profile.github} className="text-link">
            <BrandIcon name="github" />
            GitHub
          </ExternalLink>
          <InstallButton />
          <button
            type="button"
            className="text-link"
            onClick={() => {
              scrollToTarget("top");
              document.getElementById("main")?.focus({ preventScroll: true });
            }}
          >
            <ArrowUp size={18} aria-hidden="true" />
            {t.footer.backToTop}
          </button>
        </div>
      </div>
    </footer>
  );
}
