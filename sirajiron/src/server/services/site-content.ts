import { cache } from "react";
import { prisma } from "@/server/db";
import { resolveLocale } from "@/server/services/language";
import type { Locale } from "@/i18n/settings";

type HomePageSections = {
  hero?: Record<string, unknown>;
  about?: Record<string, unknown>;
  excellence?: Record<string, unknown>;
  services?: Record<string, unknown>;
  sisterConcerns?: Record<string, unknown>;
  gallery?: Record<string, unknown>;
  contact?: Record<string, unknown>;
};

export type HomePageContent = {
  title: string;
  description?: string | null;
  sections: HomePageSections;
  heroImage: {
    id: string;
    url: string;
    thumbnailUrl: string | null;
    altText: string | null;
  } | null;
};

export const getHomePageContent = cache(async (localeParam: string) => {
  const locale = (await resolveLocale(localeParam)) as Locale;

  const page = await prisma.page.findUnique({
    where: { slug: "home" },
    include: {
      versions: {
        where: {
          language: {
            code: locale,
          },
        },
        orderBy: {
          versionNumber: "desc",
        },
        take: 1,
        include: {
          heroImage: true,
        },
      },
    },
  });

  let version = page?.versions.at(0);

  if (!version && page) {
    version = await prisma.pageVersion.findFirst({
      where: {
        pageId: page.id,
      },
      orderBy: {
        versionNumber: "desc",
      },
      include: {
        heroImage: true,
      },
    });
  }

  if (!version) {
    return null;
  }

  return {
    title: version.title,
    description: version.description,
    sections: (version.sections as HomePageSections) ?? {},
    heroImage: version.heroImage ?? null,
  } satisfies HomePageContent;
});

export const getServicesForLocale = cache(async (localeParam: string) => {
  const locale = (await resolveLocale(localeParam)) as Locale;

  const services = await prisma.service.findMany({
    orderBy: { order: "asc" },
    include: {
      translations: {
        where: {
          language: { code: locale },
        },
      },
      galleryItems: {
        take: 1,
        include: { media: true },
      },
    },
  });

  return services.map((service) => {
    const translation = service.translations.at(0);
    const media = service.galleryItems.at(0)?.media;
    return {
      id: service.id,
      slug: service.slug,
      order: service.order,
      name: translation?.name ?? service.slug,
      summary: translation?.summary ?? "",
      body: translation?.body ?? null,
      media: media
        ? {
            id: media.id,
            url: media.url,
            altText: media.altText,
          }
        : null,
    };
  });
});

export const getSisterConcernsForLocale = cache(async (localeParam: string) => {
  const locale = (await resolveLocale(localeParam)) as Locale;

  const concerns = await prisma.sisterConcern.findMany({
    orderBy: { order: "asc" },
    include: {
      translations: {
        where: {
          language: { code: locale },
        },
      },
      media: {
        take: 1,
        include: { media: true },
      },
    },
  });

  return concerns.map((concern) => {
    const translation = concern.translations.at(0);
    const media = concern.media.at(0)?.media;
    return {
      id: concern.id,
      slug: concern.slug,
      order: concern.order,
      website: concern.website,
      name: translation?.name ?? concern.slug,
      summary: translation?.summary ?? "",
      media: media
        ? {
            id: media.id,
            url: media.url,
            altText: media.altText,
          }
        : null,
    };
  });
});

export const getGalleryMedia = cache(async () => {
  const gallery = await prisma.gallery.findUnique({
    where: { slug: "main-gallery" },
    include: {
      items: {
        include: {
          media: true,
        },
        orderBy: {
          order: "asc",
        },
      },
    },
  });

  if (!gallery) return [];

  return gallery.items.map((item) => ({
    id: item.media.id,
    url: item.media.url,
    thumbnailUrl: item.media.thumbnailUrl ?? item.media.url,
    caption: item.caption,
    mimeType: item.media.mimeType,
  }));
});

export const getSiteSettings = cache(async () => {
  const settings = await prisma.setting.findMany({
    where: {
      key: {
        in: ["site.contact", "site.social"],
      },
    },
  });

  const contact = settings.find((setting) => setting.key === "site.contact");
  const social = settings.find((setting) => setting.key === "site.social");

  return {
    contact: (contact?.value as Record<string, unknown>) ?? null,
    social: (social?.value as Record<string, unknown>) ?? null,
  };
});

export const getServiceDetail = cache(
  async (localeParam: string, slug: string) => {
    const locale = (await resolveLocale(localeParam)) as Locale;

    const service = await prisma.service.findUnique({
      where: { slug },
      include: {
        translations: {
          where: {
            language: { code: locale },
          },
        },
        galleryItems: {
          orderBy: { order: "asc" },
          include: { media: true },
        },
        files: {
          include: { media: true },
        },
      },
    });

    if (!service) return null;

    const translation = service.translations.at(0);

    return {
      id: service.id,
      slug: service.slug,
      name: translation?.name ?? service.slug,
      summary: translation?.summary ?? "",
      body: translation?.body ?? null,
      gallery: service.galleryItems.map((item) => ({
        id: item.media.id,
        url: item.media.url,
        caption: item.caption,
        mimeType: item.media.mimeType,
        altText: item.media.altText,
      })),
      documents: service.files.map((file) => ({
        id: file.media.id,
        label: file.label,
        url: file.media.url,
      })),
    };
  },
);

export const getSisterConcernDetail = cache(
  async (localeParam: string, slug: string) => {
    const locale = (await resolveLocale(localeParam)) as Locale;

    const concern = await prisma.sisterConcern.findUnique({
      where: { slug },
      include: {
        translations: {
          where: {
            language: { code: locale },
          },
        },
        media: {
          include: { media: true },
        },
      },
    });

    if (!concern) return null;

    const translation = concern.translations.at(0);

    return {
      id: concern.id,
      slug: concern.slug,
      name: translation?.name ?? concern.slug,
      summary: translation?.summary ?? "",
      body: translation?.body ?? null,
      website: concern.website,
      media: concern.media.map((item) => ({
        id: item.media.id,
        url: item.media.url,
        altText: item.media.altText,
      })),
    };
  },
);
