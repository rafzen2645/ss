"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

type HeroData = {
  headline?: string;
  subheadline?: string;
  ctaPrimary?: { label: string; href: string };
  ctaSecondary?: { label: string; href: string };
};

type Props = {
  locale: string;
  data: HeroData | undefined;
  heroImage: {
    url: string;
    altText: string | null;
  } | null;
  description?: string | null;
};

export default function HeroSection({ locale, data, heroImage, description }: Props) {
  const primaryHref = data?.ctaPrimary?.href ?? `/${locale}#services`;
  const secondaryHref = data?.ctaSecondary?.href ?? `/${locale}#contact`;

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-br from-background via-white to-muted/50"
    >
      <div className="container grid gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
        <div className="flex flex-col justify-center gap-6">
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="inline-flex max-w-max items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-primary"
          >
            {data?.headline ?? "Siraj Iron Pvt. Ltd."}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="font-display text-4xl font-semibold text-secondary md:text-5xl"
          >
            {data?.subheadline ??
              "Precision steel fabrication, sheet forging, and engineered solutions for Bangladesh."}
          </motion.h1>
          {description ? (
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
              className="max-w-xl text-base text-muted-foreground"
            >
              {description}
            </motion.p>
          ) : null}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
            className="flex flex-wrap gap-3"
          >
            <Link
              href={primaryHref}
              className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-subtle transition hover:bg-primary/90"
            >
              {data?.ctaPrimary?.label ?? "Explore Our Services"}
            </Link>
            <Link
              href={secondaryHref}
              className="rounded-full border border-primary/30 px-6 py-3 text-sm font-semibold text-primary transition hover:border-primary hover:bg-primary/10"
            >
              {data?.ctaSecondary?.label ?? "Contact Us"}
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          className="relative"
        >
          <div className="absolute inset-0 -translate-x-10 -translate-y-10 rounded-full bg-primary/10 blur-3xl" />
          <div className="relative overflow-hidden rounded-3xl shadow-card">
            {heroImage ? (
              <Image
                src={heroImage.url}
                alt={heroImage.altText ?? "Siraj Iron facility"}
                width={900}
                height={720}
                className="h-full w-full object-cover"
                priority
              />
            ) : (
              <div className="flex h-full min-h-[320px] items-center justify-center bg-muted/40">
                <span className="text-sm text-muted-foreground">
                  Hero image coming soon
                </span>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
