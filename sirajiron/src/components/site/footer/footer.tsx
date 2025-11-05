"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { Mail, MapPin, Phone } from "lucide-react";

type Props = {
  locale: string;
  settings: {
    contact: Record<string, unknown> | null;
    social: Record<string, unknown> | null;
  };
};

export default function Footer({ locale, settings }: Props) {
  const tCommon = useTranslations("common");
  const tNav = useTranslations("navigation");
  const tContact = useTranslations("contact");

  const contact = settings.contact as
    | {
        email?: string;
        phone?: string;
        address?: string;
        hours?: string;
      }
    | undefined;

  const social = settings.social as
    | {
        facebook?: string;
        linkedin?: string;
        youtube?: string;
      }
    | undefined;

  const navItems = [
    { label: tNav("home"), href: `/${locale}` },
    { label: tNav("about"), href: `/${locale}#about` },
    { label: tNav("services"), href: `/${locale}#services` },
    { label: tNav("sisterConcerns"), href: `/${locale}#sister-concerns` },
    { label: tNav("contact"), href: `/${locale}#contact` },
  ];

  return (
    <footer className="bg-secondary text-primary-foreground">
      <div className="container grid gap-10 py-12 lg:grid-cols-4">
        <div className="space-y-4">
          <h3 className="font-display text-2xl font-semibold">
            {tCommon("companyName")}
          </h3>
          <p className="max-w-sm text-sm text-primary-foreground/80">
            {tCommon("tagline")}
          </p>
          <div className="flex gap-3">
            {social?.facebook ? (
              <Link
                href={social.facebook}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white/10"
                target="_blank"
                rel="noreferrer"
              >
                Fb
              </Link>
            ) : null}
            {social?.linkedin ? (
              <Link
                href={social.linkedin}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white/10"
                target="_blank"
                rel="noreferrer"
              >
                In
              </Link>
            ) : null}
            {social?.youtube ? (
              <Link
                href={social.youtube}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white/10"
                target="_blank"
                rel="noreferrer"
              >
                Yt
              </Link>
            ) : null}
          </div>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide">
            {tCommon("footerQuickLinks")}
          </h4>
          <ul className="space-y-2 text-sm text-primary-foreground/80">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3 text-sm text-primary-foreground/80">
          <h4 className="text-sm font-semibold uppercase tracking-wide">
            {tNav("contact")}
          </h4>
          {contact?.address ? (
            <p className="flex items-start gap-2">
              <MapPin className="mt-1 h-4 w-4" />
              <span>{contact.address}</span>
            </p>
          ) : null}
          {contact?.phone ? (
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <a href={`tel:${contact.phone}`} className="hover:text-white">
                {contact.phone}
              </a>
            </p>
          ) : null}
          {contact?.email ? (
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <a
                href={`mailto:${contact.email}`}
                className="hover:text-white"
              >
                {contact.email}
              </a>
            </p>
          ) : null}
          {contact?.hours ? <p>{contact.hours}</p> : null}
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide">
            {tContact("newsletterTitle")}
          </h4>
          <p className="mb-4 text-sm text-primary-foreground/80">
            {tContact("newsletterDescription")}
          </p>
          <form className="flex flex-col gap-3" action="#">
            <input
              type="email"
              placeholder={tCommon("newsletterPlaceholder")}
              className="w-full rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm text-white placeholder:text-white/70 focus:border-white focus:outline-none"
              required
            />
            <button
              type="submit"
              className="w-full rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              {tCommon("newsletterCta")}
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-white/10 py-4">
        <div className="container flex flex-col items-center justify-between gap-2 text-xs text-primary-foreground/70 md:flex-row">
          <span>
            &copy; {new Date().getFullYear()} {tCommon("companyName")}. All rights
            reserved.
          </span>
          <div className="flex gap-4">
            <Link href={`/${locale}/privacy`} className="hover:text-white">
              {tCommon("privacy")}
            </Link>
            <Link href={`/${locale}/terms`} className="hover:text-white">
              {tCommon("terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
