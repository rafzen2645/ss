"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";

type SisterConcern = {
  id: string;
  slug: string;
  name: string;
  summary: string | null;
  website: string | null;
  media: {
    url: string;
    altText: string | null;
  } | null;
};

type Props = {
  locale: string;
  concerns: SisterConcern[];
};

export default function SisterConcernsSection({ locale, concerns }: Props) {
  const t = useTranslations("sisterConcerns");

  if (concerns.length === 0) return null;

  return (
    <section
      id="sister-concerns"
      className="bg-gradient-to-b from-white to-muted/40 py-16 lg:py-24"
    >
      <div className="container space-y-12">
        <div className="text-center">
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
            className="mx-auto mt-3 max-w-2xl text-base text-muted-foreground"
          >
            {t("sectionSubtitle")}
          </motion.p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {concerns.map((concern, index) => (
            <motion.article
              key={concern.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="flex h-full flex-col overflow-hidden rounded-3xl border border-muted bg-white shadow-card"
            >
              {concern.media ? (
                <div className="relative h-40">
                  <Image
                    src={concern.media.url}
                    alt={concern.media.altText ?? concern.name}
                    fill
                    className="object-cover"
                  />
                </div>
              ) : null}
              <div className="flex flex-1 flex-col gap-4 p-6">
                <h3 className="font-display text-xl font-semibold text-secondary">
                  {concern.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {concern.summary}
                </p>
                <div className="mt-auto">
                  {concern.website ? (
                    <Link
                      href={concern.website}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:gap-3"
                    >
                      Visit site
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  ) : (
                    <Link
                      href={`/${locale}/sister-concerns/${concern.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:gap-3"
                    >
                      Learn more
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
