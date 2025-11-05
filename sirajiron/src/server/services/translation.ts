import { cache } from "react";
import { prisma } from "@/server/db";
import type { Locale } from "@/i18n/settings";

type Messages = Record<string, Record<string, string>>;

const importFallback = async (locale: Locale): Promise<Messages> => {
  switch (locale) {
    case "bn":
      return (await import("@/i18n/messages/bn.json")).default;
    case "en":
    default:
      return (await import("@/i18n/messages/en.json")).default;
  }
};

export const getTranslationMessages = cache(async (locale: Locale) => {
  const records = await prisma.translationValue.findMany({
    where: {
      language: {
        code: locale,
      },
    },
    include: {
      translationKey: true,
    },
  });

  if (records.length === 0) {
    return importFallback(locale);
  }

  const messages: Messages = {};

  for (const record of records) {
    const namespace = record.translationKey.namespace ?? "common";
    const key = record.translationKey.key;
    const value = record.text ?? record.translationKey.defaultText ?? "";

    if (!messages[namespace]) {
      messages[namespace] = {};
    }

    messages[namespace][key] = value;
  }

  return messages;
});

export const getTranslationNamespaces = () => [
  "common",
  "navigation",
  "home",
  "services",
  "sisterConcerns",
  "gallery",
  "contact",
  "forms",
  "admin",
  "settings",
  "seo",
];
