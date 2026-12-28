import type { Locale } from "@/types";
import { en } from "./en";
import { vi, type Dictionary } from "./vi";

export const defaultLocale: Locale = "vi";
export const locales: Locale[] = ["vi", "en"];
export const dictionaries: Record<Locale, Dictionary> = { vi, en };
export type { Dictionary };
