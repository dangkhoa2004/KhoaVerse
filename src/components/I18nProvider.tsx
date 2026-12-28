"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore, type ReactNode } from "react";
import { defaultLocale, dictionaries, locales, type Dictionary } from "@/dictionaries";
import type { Locale, Localized } from "@/types";

const STORAGE_KEY = "khoaverse:locale";
const listeners = new Set<() => void>();
/** Giữ lựa chọn khi trình duyệt chặn localStorage. */
let memory: Locale | null = null;

const isLocale = (value: unknown): value is Locale => locales.includes(value as Locale);

function read(): Locale {
  if (memory) return memory;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isLocale(stored) ? stored : defaultLocale;
  } catch {
    return defaultLocale;
  }
}

function write(locale: Locale) {
  memory = locale;
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // Vẫn đổi ngôn ngữ trong phiên này.
  }
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    memory = null;
    notify();
  };
  listeners.add(notify);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", onStorage);
  };
}

interface I18n {
  locale: Locale;
  t: Dictionary;
  /** Chọn đúng bản dịch của một trường dữ liệu song ngữ. */
  pick: <T>(value: Localized<T>) => T;
  setLocale: (locale: Locale) => void;
}

const I18nContext = createContext<I18n | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, read, () => defaultLocale);
  const pick = useCallback(<T,>(value: Localized<T>) => value[locale], [locale]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo(() => ({ locale, t: dictionaries[locale], pick, setLocale: write }), [locale, pick]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18n {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n phải được dùng bên trong I18nProvider");
  return value;
}
