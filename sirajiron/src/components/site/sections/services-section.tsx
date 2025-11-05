"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";

type ServiceItem = {
  id: string;
  slug: string;
  name: string;
  summary: string | null;
  media: {
    url: string;
    altText: string | null;
  } | null;
};

type Props = {
  locale: string;
  services: ServiceItem[];
};

export default function ServicesSection({ locale, services }: Props) {
  const t = useTranslations("services");

  if (services.length === 0) return null;

  return (
    <section id="services" className="bg-white py-16 lg:py-24">
      <div className="container space-y-12">
        <div className="flex flex-col gap-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl font-semibold text-secondary"
          >
            {t("sectionTitle")}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto max-w-2xl text-base text-muted-foreground"
          >
            {t("sectionSubtitle")}
          </motion.p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {services.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group overflow-hidden rounded-3xl border border-muted bg-muted/30 shadow-subtle transition hover:-translate-y-1 hover:shadow-card"
            >
              {service.media ? (
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={service.media.url}
                    alt={service.media.altText ?? service.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-secondary/30 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-sm font-semibold uppercase tracking-wide text-white/80">
                    {service.name}
                  </div>
                </div>
              ) : null}
              <div className="space-y-4 p-8">
                <h3 className="font-display text-2xl font-semibold text-secondary">
                  {service.name}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {service.summary}
                </p>
                <Link
                  href={`/${locale}/services/${service.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:gap-3"
                >
                  {t("learnMore")}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
