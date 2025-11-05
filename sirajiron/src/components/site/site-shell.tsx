import type { ReactNode } from "react";
import { Suspense } from "react";
import Header from "@/components/site/top-nav/header";
import Footer from "@/components/site/footer/footer";

type LanguageRecord = {
  code: string;
  name: string;
  direction: "LTR" | "RTL";
  isDefault: boolean;
};

type SiteSettings = {
  contact: Record<string, unknown> | null;
  social: Record<string, unknown> | null;
};

type Props = {
  locale: string;
  languages: LanguageRecord[];
  settings: SiteSettings;
  children: ReactNode;
};

export default function SiteShell({
  locale,
  languages,
  settings,
  children,
}: Props) {
  return (
    <div className="flex min-h-screen flex-col">
      <Suspense fallback={null}>
        <Header locale={locale} languages={languages} />
      </Suspense>
      <main className="flex-1">{children}</main>
      <Footer locale={locale} settings={settings} />
    </div>
  );
}
