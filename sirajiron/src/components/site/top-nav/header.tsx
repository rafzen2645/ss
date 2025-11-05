"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import LanguageSwitcher from "@/components/site/top-nav/language-switcher";
import { cn } from "@/lib/utils";

type Props = {
  locale: string;
  languages: Array<{
    code: string;
    name: string;
    direction: "LTR" | "RTL";
    isDefault: boolean;
  }>;
};

export default function Header({ locale, languages }: Props) {
  const t = useTranslations("navigation");
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname, locale]);

  const navItems = [
    { label: t("home"), href: `/${locale}` },
    { label: t("about"), href: `/${locale}#about` },
    { label: t("sirajIron"), href: `/${locale}#excellence` },
    { label: t("services"), href: `/${locale}#services` },
    { label: t("sisterConcerns"), href: `/${locale}#sister-concerns` },
    { label: t("contact"), href: `/${locale}#contact` },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all",
        isScrolled ? "bg-white/90 shadow-card backdrop-blur" : "bg-transparent",
      )}
    >
      <div className="container flex items-center justify-between py-4">
        <Link href={`/${locale}`} className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-primary-foreground shadow-card">
            <span className="text-lg font-bold">SI</span>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg font-semibold leading-tight">
              Siraj Iron Pvt. Ltd.
            </span>
            <span className="text-xs text-muted-foreground">
              Precision Steel Fabrication
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-10 xl:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-secondary transition hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 xl:flex">
          <LanguageSwitcher locale={locale} languages={languages} />
          <Link
            href={`/${locale}#quote`}
            className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-subtle transition hover:bg-primary/90"
          >
            {t("quote")}
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-border bg-white/80 p-2 text-secondary shadow-subtle xl:hidden"
          onClick={() => setMobileOpen((value) => !value)}
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        className={cn(
          "xl:hidden",
          mobileOpen ? "block" : "hidden",
        )}
      >
        <div className="container pb-6">
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg bg-white/80 px-4 py-3 text-base font-medium text-secondary shadow-subtle transition hover:bg-primary/10 hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex items-center justify-between">
            <LanguageSwitcher locale={locale} languages={languages} />
            <Link
              href={`/${locale}#quote`}
              className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-subtle transition hover:bg-primary/90"
            >
              {t("quote")}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
