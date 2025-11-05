import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { getLanguages } from "@/server/services/language";
import { getSiteSettings } from "@/server/services/site-content";
import SiteShell from "@/components/site/site-shell";

type Props = {
  children: ReactNode;
  params: {
    locale: string;
  };
};

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children, params }: Props) {
  const [languages, settings] = await Promise.all([
    getLanguages(),
    getSiteSettings(),
  ]);

  const locale = params.locale;
  const matchingLanguage = languages.find(
    (language) => language.code.toLowerCase() === locale.toLowerCase(),
  );

  if (!matchingLanguage) {
    notFound();
  }

  return (
    <SiteShell
      locale={matchingLanguage.code}
      languages={languages}
      settings={settings}
    >
      {children}
    </SiteShell>
  );
}
