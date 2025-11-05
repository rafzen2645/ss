import { notFound } from "next/navigation";
import HeroSection from "@/components/site/sections/hero-section";
import AboutSection from "@/components/site/sections/about-section";
import ExcellenceSection from "@/components/site/sections/excellence-section";
import ServicesSection from "@/components/site/sections/services-section";
import SisterConcernsSection from "@/components/site/sections/sister-concerns-section";
import GallerySection from "@/components/site/sections/gallery-section";
import QuoteSection from "@/components/site/sections/quote-section";
import ContactSection from "@/components/site/sections/contact-section";
import {
  getGalleryMedia,
  getHomePageContent,
  getServicesForLocale,
  getSisterConcernsForLocale,
  getSiteSettings,
} from "@/server/services/site-content";

type Props = {
  params: {
    locale: string;
  };
};

export default async function HomePage({ params }: Props) {
  const locale = params.locale;

  const [homeContent, services, concerns, media, settings] = await Promise.all([
    getHomePageContent(locale),
    getServicesForLocale(locale),
    getSisterConcernsForLocale(locale),
    getGalleryMedia(),
    getSiteSettings(),
  ]);

  if (!homeContent) {
    notFound();
  }

  const heroData = homeContent.sections.hero as {
    headline?: string;
    subheadline?: string;
    ctaPrimary?: { label: string; href: string };
    ctaSecondary?: { label: string; href: string };
  } | undefined;

  const aboutData = homeContent.sections.about as {
    title?: string;
    body?: string;
    stats?: Array<{ label: string; value: string }>;
  } | undefined;

  const excellenceData = homeContent.sections.excellence as {
    title?: string;
    items?: Array<{ title: string; description: string; icon?: string }>;
  } | undefined;

  type ContactSettings = {
    email?: string;
    phone?: string;
    address?: string;
    hours?: string;
    mapEmbedUrl?: string;
  };

  const contactInfo = (settings.contact as ContactSettings | null) ?? null;

  return (
    <>
      <HeroSection
        locale={locale}
        data={heroData}
        heroImage={homeContent.heroImage}
        description={homeContent.description}
      />
      <AboutSection data={aboutData} />
      <ExcellenceSection data={excellenceData} />
      <ServicesSection locale={locale} services={services} />
      <SisterConcernsSection locale={locale} concerns={concerns} />
      <GallerySection media={media} />
      <QuoteSection locale={locale} />
      <ContactSection locale={locale} contact={contactInfo} />
    </>
  );
}
