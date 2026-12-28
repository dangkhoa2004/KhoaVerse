"use client";

import { Menu, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ComponentProps } from "react";
import { useI18n } from "@/components/I18nProvider";
import { Logo } from "@/components/ui/Logo";
import { locales } from "@/dictionaries";
import { useAudioPlaying } from "@/hooks/useAudioPlaying";
import { stopAudio } from "@/lib/audio";
import { setEffectsEnabled, useEffectsEnabled } from "@/hooks/useEffectsEnabled";
import { useActiveSection } from "@/hooks/useActiveSection";
import type { SectionId } from "@/types";

const sections: readonly SectionId[] = ["home", "about", "skills", "projects", "journey", "contact"];

export function Header() {
  const { t } = useI18n();
  const onHome = usePathname() === "/";
  const activeSection = useActiveSection(sections, onHome);
  const active: SectionId | null = onHome ? activeSection : null;
  const playing = useAudioPlaying();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <header
      ref={header}
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
        scrolled || open ? "border-line bg-bg/80 backdrop-blur-lg" : "border-transparent"
      }`}
    >
      <div className="container-page flex h-18 items-center justify-between gap-4">
        <SectionLink onHome={onHome} id="home" aria-label={t.nav.logo} onClick={() => setOpen(false)}>
          <Logo compact={playing} />
        </SectionLink>

        <div className="flex items-center gap-1.5 sm:gap-2 xl:gap-4">
          <nav aria-label={t.nav.label} className="hidden lg:block">
            <ul className="flex">
              {sections.map((id) => (
                <li key={id}>
                  <SectionLink
                    onHome={onHome}
                    id={id}
                    aria-current={active === id ? "location" : undefined}
                    className="group relative flex h-11 items-center px-3.5 text-[0.95rem] text-muted transition-colors hover:text-text aria-[current]:text-text"
                  >
                    <span className="roll" data-text={t.nav[id]}>
                      <span>{t.nav[id]}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3.5 bottom-1.5 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-300 group-aria-[current]:scale-x-100"
                    />
                  </SectionLink>
                </li>
              ))}
            </ul>
          </nav>

          {playing && (
            <button type="button" className="icon-button" aria-label={t.sound.stop} title={t.sound.stop} onClick={stopAudio}>
              <span aria-hidden="true" className="mini-bars">
                <span />
                <span />
                <span />
                <span />
              </span>
            </button>
          )}
          <EffectsToggle />
          <LanguageSwitch />

          <button
            ref={toggle}
            type="button"
            className="icon-button text-text lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <span aria-hidden="true" className="scroll-progress absolute inset-x-0 -bottom-px h-0.5 bg-linear-to-r from-primary to-accent" />

      <nav id="mobile-menu" aria-label={t.nav.label} hidden={!open} className="absolute inset-x-0 top-full border-y border-line bg-bg/97 lg:hidden">
        <ul className="container-page max-h-[calc(100svh-4.5rem)] overflow-y-auto py-3" data-lenis-prevent>
          {sections.map((id) => (
            <li key={id}>
              <SectionLink
                onHome={onHome}
                id={id}
                aria-current={active === id ? "location" : undefined}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center border-l-2 border-transparent pl-4 text-lg text-muted aria-[current]:border-accent aria-[current]:text-text"
              >
                {t.nav[id]}
              </SectionLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

/** Ở trang chủ dùng thẻ a để PageEffects cuộn mượt, ở trang khác dùng Link để chuyển trang. */
function SectionLink({ onHome, id, ...props }: Omit<ComponentProps<typeof Link>, "href"> & { onHome: boolean; id: SectionId }) {
  return onHome ? <a href={`#${id}`} {...props} /> : <Link href={`/#${id}`} {...props} />;
}

function EffectsToggle() {
  const { t } = useI18n();
  const enabled = useEffectsEnabled();
  const label = enabled ? t.nav.effectsOff : t.nav.effectsOn;
  return (
    <button type="button" className="icon-button" aria-label={label} title={label} onClick={() => setEffectsEnabled(!enabled)}>
      <Sparkles size={20} aria-hidden="true" className={enabled ? "text-accent" : ""} />
    </button>
  );
}

function LanguageSwitch() {
  const { locale, setLocale, t } = useI18n();
  return (
    <div role="group" aria-label={t.nav.language} className="flex rounded-lg border border-line p-0.5">
      {locales.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={locale === code}
          aria-label={code === "vi" ? "VI, Tiếng Việt" : "EN, English"}
          onClick={() => setLocale(code)}
          className="min-h-9 min-w-10 rounded-md text-sm font-medium text-muted transition-colors hover:text-text aria-pressed:bg-raised aria-pressed:text-text"
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
