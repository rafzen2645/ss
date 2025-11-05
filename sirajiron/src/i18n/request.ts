import { getRequestConfig } from "next-intl/server";
import { resolveLocale } from "@/server/services/language";
import { getTranslationMessages } from "@/server/services/translation";
import { DEFAULT_LOCALE, type Locale } from "@/i18n/settings";

export default getRequestConfig(async ({ requestLocale }) => {
  let locale: Locale;
  try {
    locale = await resolveLocale(requestLocale ?? undefined);
  } catch (error) {
    console.error("Failed to resolve locale", error);
    locale = DEFAULT_LOCALE as Locale;
  }

  const messages = await getTranslationMessages(locale);

  return {
    locale,
    messages,
  };
});
