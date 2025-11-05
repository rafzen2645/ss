"use client";

import { useTranslations } from "next-intl";
import QuoteForm from "@/components/site/forms/quote-form";

type Props = {
  locale: string;
};

export default function QuoteSection({ locale }: Props) {
  const t = useTranslations("forms");

  return (
    <section id="quote" className="bg-white py-16 lg:py-24">
      <div className="container grid gap-8 lg:grid-cols-[1fr_1fr]">
        <div className="space-y-5">
          <h2 className="font-display text-3xl font-semibold text-secondary">
            {t("quoteTitle")}
          </h2>
          <p className="text-base text-muted-foreground">
            {t("quoteSubtitle")}
          </p>
          <ul className="space-y-3 text-sm text-secondary/80">
            <li>• Project-based and recurring programs supported</li>
            <li>• Engineering review and rapid prototyping</li>
            <li>• Logistics coordination across Bangladesh</li>
            <li>• Secure document handling and NDA ready</li>
          </ul>
        </div>
        <div className="rounded-3xl bg-muted/20 p-6 shadow-card">
          <QuoteForm locale={locale} />
        </div>
      </div>
    </section>
  );
}
