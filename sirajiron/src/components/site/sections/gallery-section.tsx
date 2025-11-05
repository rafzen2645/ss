"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

type MediaItem = {
  id: string;
  url: string;
  thumbnailUrl: string;
  caption?: string | null;
  mimeType: string;
};

type Props = {
  media: MediaItem[];
};

export default function GallerySection({ media }: Props) {
  const t = useTranslations("gallery");
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = useMemo(
    () => [
      { id: "all", label: t("all") },
      { id: "photos", label: t("photos") },
      { id: "videos", label: t("videos") },
    ],
    [t],
  );

  const filteredMedia = useMemo(() => {
    if (activeFilter === "photos") {
      return media.filter((item) => item.mimeType.startsWith("image"));
    }
    if (activeFilter === "videos") {
      return media.filter((item) => item.mimeType.startsWith("video"));
    }
    return media;
  }, [media, activeFilter]);

  if (media.length === 0) return null;

  return (
    <section id="gallery" className="bg-white py-16 lg:py-24">
      <div className="container space-y-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl font-semibold text-secondary"
          >
            {t("sectionTitle")}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-2xl text-base text-muted-foreground"
          >
            {t("sectionSubtitle")}
          </motion.p>
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveFilter(category.id)}
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${activeFilter === category.id ? "border-primary bg-primary text-primary-foreground" : "border-muted text-secondary hover:border-primary/40"}`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {filteredMedia.length === 0 ? (
          <p className="text-center text-sm text-muted-foreground">
            {t("emptyState")}
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMedia.map((item, index) => (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4 }}
                className="group relative overflow-hidden rounded-2xl border border-muted bg-muted/20 shadow-subtle"
              >
                <div className="relative h-60 w-full overflow-hidden">
                  <Image
                    src={item.thumbnailUrl ?? item.url}
                    alt={item.caption ?? "Gallery asset"}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/70 via-secondary/10 to-transparent opacity-0 transition group-hover:opacity-100" />
                  <span className="absolute bottom-4 left-4 text-sm font-semibold text-white">
                    {item.caption}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        )}
      </div>
      {lightboxIndex !== null ? (
        <Lightbox
          open
          index={lightboxIndex}
          close={() => setLightboxIndex(null)}
          slides={filteredMedia.map((item) => ({
            src: item.url,
            description: item.caption ?? undefined,
          }))}
        />
      ) : null}
    </section>
  );
}
