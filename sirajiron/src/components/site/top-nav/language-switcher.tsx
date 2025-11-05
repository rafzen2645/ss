"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter } from "next-intl/client";
import { useTranslations } from "next-intl";
import { Languages } from "lucide-react";
import { cn } from "@/lib/utils";

type LanguageItem = {
  code: string;
  name: string;
  direction: "LTR" | "RTL";
  isDefault: boolean;
};

type Props = {
  locale: string;
  languages: LanguageItem[];
};

export default function LanguageSwitcher({ locale, languages }: Props) {
  const t = useTranslations("common");
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const currentLanguage = useMemo(
    () =>
      languages.find(
        (language) => language.code.toLowerCase() === locale.toLowerCase(),
      ) ?? languages[0],
    [languages, locale],
  );

  if (!currentLanguage) return null;

  const handleSelect = (code: string) => {
    setOpen(false);
    router.push(pathname, { locale: code });
  };

  return (
    <div className="relative inline-block text-left">
      <button
        type="button"
        className="flex items-center gap-2 rounded-full border border-border bg-white/80 px-3 py-1.5 text-sm font-medium text-secondary shadow-subtle transition hover:border-primary/60 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <Languages className="h-4 w-4" />
        <span>{currentLanguage.name}</span>
      </button>
      {open ? (
        <div className="absolute right-0 z-50 mt-2 min-w-[10rem] origin-top-right rounded-lg border border-border bg-white shadow-card">
          <ul
            role="listbox"
            aria-label={t("language")}
            className="py-2"
          >
            {languages.map((language) => {
              const isActive =
                language.code.toLowerCase() === locale.toLowerCase();
              return (
                <li key={language.code}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    className={cn(
                      "flex w-full items-center px-4 py-2 text-left text-sm transition",
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-secondary hover:bg-muted/70",
                    )}
                    onClick={() => handleSelect(language.code)}
                  >
                    <span>{language.name}</span>
                    {language.isDefault ? (
                      <span className="ml-auto text-xs text-muted-foreground">
                        Default
                      </span>
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
