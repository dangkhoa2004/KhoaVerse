"use client";

import { Copy, Mail } from "lucide-react";
import { useState } from "react";
import { useI18n } from "@/components/I18nProvider";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/data/profile";

export function Contact() {
  const { t } = useI18n();
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const { email, facebook, linkedin, github } = profile;

  const copyEmail = async () => {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="section border-t border-line">
      <Reveal className="container-page">
        <h2 id="contact-title" className="max-w-4xl font-display text-[clamp(2.4rem,6.5vw,5rem)] font-semibold leading-[1.1] tracking-[-0.02em] [font-stretch:116%]">
          {t.contact.title}
        </h2>
        <p className="mt-6 max-w-xl text-lg text-muted">{email ? t.contact.withEmail : t.contact.withoutEmail}</p>
        {email && <p className="mt-4 text-xl font-medium break-all">{email}</p>}

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {email && (
            <>
              <a href={`mailto:${email}`} className="btn btn-primary">
                <Mail size={18} aria-hidden="true" />
                {t.contact.sendEmail}
              </a>
              <button type="button" onClick={copyEmail} className="btn btn-secondary">
                <Copy size={18} aria-hidden="true" />
                {t.contact.copyEmail}
              </button>
            </>
          )}
          <ExternalLink href={github} className={`btn ${email ? "btn-secondary" : "btn-primary"}`}>
            <BrandIcon name="github" />
            {t.contact.github}
          </ExternalLink>
          {facebook && (
            <ExternalLink href={facebook} className="btn btn-secondary">
              <BrandIcon name="facebook" />
              Facebook
            </ExternalLink>
          )}
          {linkedin && (
            <ExternalLink href={linkedin} className="btn btn-secondary">
              LinkedIn
            </ExternalLink>
          )}
        </div>
        <p role="status" className="mt-4 min-h-6 text-sm text-muted">
          {copyState === "copied" && t.contact.copied}
          {copyState === "failed" && t.contact.copyFailed}
        </p>
      </Reveal>
    </section>
  );
}
