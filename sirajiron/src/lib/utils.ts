import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatPhoneNumber = (value: string) => {
  if (!value) return "";
  const digits = value.replace(/\D/g, "");
  if (digits.length <= 4) return digits;
  if (digits.length <= 7) {
    return `${digits.slice(0, 4)}-${digits.slice(4)}`;
  }
  return `${digits.slice(0, 4)}-${digits.slice(4, 7)}-${digits.slice(7)}`;
};

export const formatDate = (date: Date | string, locale = "en") => {
  try {
    const value = typeof date === "string" ? new Date(date) : date;
    return new Intl.DateTimeFormat(locale, {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(value);
  } catch (error) {
    console.error("Failed to format date", error);
    return "--";
  }
};

export const isRtlLanguage = (locale: string) => {
  const rtlLanguages = ["ar", "he", "fa", "ur" ];
  return rtlLanguages.includes(locale.toLowerCase());
};
