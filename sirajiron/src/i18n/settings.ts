export const DEFAULT_LOCALE = "en";
export const FALLBACK_LOCALE = "en";
export const SUPPORTED_LOCALES = ["en", "bn"] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const RTL_LOCALES = ["ar", "he", "fa", "ur"] as const;
