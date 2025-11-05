import createMiddleware from "next-intl/middleware";
import { DEFAULT_LOCALE, SUPPORTED_LOCALES } from "@/i18n/settings";

export default createMiddleware({
  defaultLocale: DEFAULT_LOCALE,
  locales: SUPPORTED_LOCALES,
  localePrefix: "always",
});

export const config = {
  matcher: [
    "/",
    "/(?!api|_next|_static|_vercel|.*\\..*|admin|studio).*",
  ],
};
