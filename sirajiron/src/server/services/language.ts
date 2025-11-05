import { cache } from "react";
import { prisma } from "@/server/db";
import {
  DEFAULT_LOCALE,
  FALLBACK_LOCALE,
  SUPPORTED_LOCALES,
  type Locale,
} from "@/i18n/settings";

type LanguageRecord = {
  code: string;
  name: string;
  direction: "LTR" | "RTL";
  isDefault: boolean;
};

export const getLanguages = cache(async (): Promise<LanguageRecord[]> => {
  const languages = await prisma.language.findMany({
    orderBy: { isDefault: "desc" },
  });

  if (languages.length === 0) {
    return SUPPORTED_LOCALES.map<LanguageRecord>((code) => ({
      code,
      name: code === "en" ? "English" : "Bengali",
      direction: code === "ar" || code === "he" ? "RTL" : "LTR",
      isDefault: code === DEFAULT_LOCALE,
    }));
  }

  return languages.map((lang) => ({
    code: lang.code,
    name: lang.name,
    direction: lang.direction,
    isDefault: lang.isDefault,
  }));
});

export const resolveLocale = async (locale?: string): Promise<Locale> => {
  const languages = await getLanguages();
  if (!locale) {
    return (languages.find((lang) => lang.isDefault)?.code ?? DEFAULT_LOCALE) as Locale;
  }

  const normalized = locale.toLowerCase();
  const match = languages.find((lang) => lang.code.toLowerCase() === normalized);
  if (match) {
    return match.code as Locale;
  }

  const fallback = languages.find((lang) => lang.code === FALLBACK_LOCALE);
  return (fallback?.code ?? DEFAULT_LOCALE) as Locale;
};

export const isRtl = async (locale: string) => {
  const languages = await getLanguages();
  const match = languages.find((lang) => lang.code === locale);
  if (!match) return false;
  return match.direction === "RTL";
};
