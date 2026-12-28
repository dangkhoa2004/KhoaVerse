"use client";

import { Download, Mail } from "lucide-react";
import { useI18n } from "@/components/I18nProvider";
import { MatrixRain } from "@/components/effects/MatrixRain";
import { CoreStage } from "@/components/three/CoreStage";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { asset } from "@/lib/site";
import { profile } from "@/data/profile";

export function Hero() {
  const { t, pick } = useI18n();
  return (
    <section id="home" aria-labelledby="hero-title" className="relative -mt-18 overflow-x-clip pt-18">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_48%_62%_at_74%_46%,rgb(88_60_190/0.24),transparent)] max-lg:bg-[radial-gradient(ellipse_90%_40%_at_50%_72%,rgb(88_60_190/0.24),transparent)]"
      />
      <MatrixRain className="opacity-55 [mask-image:linear-gradient(100deg,rgb(0_0_0/0.28)_35%,#000_75%),linear-gradient(#000_60%,transparent)] [mask-composite:intersect]" />
      <div className="container-page grid items-center gap-x-6 py-10 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:py-6">
        <div className="hero-depth relative z-10 [--shift:-24px] lg:[--shift:-70px]">
          <div className="hero-in">
            <h1 id="hero-title">
              <span className="block font-sans text-lg font-normal text-muted">{t.hero.greeting}</span>
              <span className="mt-1 block text-[clamp(3.1rem,7.4vw,6.5rem)] font-bold leading-[1.08] tracking-[-0.03em] [font-stretch:122%] max-sm:text-[13.5vw]">
                {profile.name}
              </span>
            </h1>
            <p className="mt-3 font-display text-[clamp(1.2rem,2.1vw,1.65rem)] font-medium text-primary-soft">{pick(profile.role)}</p>
            <p className="mt-5 max-w-[34rem] text-lg text-muted">{pick(profile.intro)}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="btn btn-primary">
                {t.hero.viewProjects}
              </a>
              {profile.cvUrl && (
                <a href={asset(profile.cvUrl)} download className="btn btn-secondary">
                  <Download size={18} aria-hidden="true" />
                  {t.hero.downloadCv}
                </a>
              )}
            </div>
            <div className="mt-4 flex flex-wrap gap-x-7">
              <ExternalLink href={profile.github} className="text-link">
                <BrandIcon name="github" />
                GitHub
              </ExternalLink>
              <a href="#contact" className="text-link">
                <Mail size={18} aria-hidden="true" />
                {t.hero.contact}
              </a>
            </div>
          </div>
        </div>
        <div className="hero-depth mx-auto w-full max-w-[34rem] [--shift:24px] lg:max-w-none lg:[--shift:110px]">
          <CoreStage />
        </div>
      </div>
    </section>
  );
}
