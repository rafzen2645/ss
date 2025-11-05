import type { ReactNode } from "react";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { resolveLocale, isRtl } from "@/server/services/language";
import { getTranslationMessages } from "@/server/services/translation";
import { AppProviders } from "@/components/providers/app-providers";
import DocumentDirection from "@/components/providers/document-direction";
import type { Locale } from "@/i18n/settings";

type Props = {
  children: ReactNode;
  params: {
    locale: string;
  };
};

export const revalidate = 0;

export default async function LocaleLayout({ children, params }: Props) {
  const locale = (await resolveLocale(params.locale)) as Locale;
  setRequestLocale(locale);
  const messages = await getTranslationMessages(locale);
  const direction = (await isRtl(locale)) ? "rtl" : "ltr";

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <AppProviders>
        <DocumentDirection
          locale={locale}
          direction={direction}
          className="bg-background text-foreground"
        >
          {children}
        </DocumentDirection>
      </AppProviders>
    </NextIntlClientProvider>
  );
}
