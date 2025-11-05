import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSisterConcernDetail } from "@/server/services/site-content";

type Props = {
  params: {
    locale: string;
    slug: string;
  };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const detail = await getSisterConcernDetail(params.locale, params.slug);
  if (!detail) {
    return {
      title: "Sister Concern",
    };
  }

  return {
    title: detail.name,
    description: detail.summary ?? undefined,
  };
}

export default async function SisterConcernDetailPage({ params }: Props) {
  const detail = await getSisterConcernDetail(params.locale, params.slug);

  if (!detail) {
    notFound();
  }

  const body = detail.body as
    | {
        intro?: string;
        highlights?: string[];
      }
    | undefined;

  return (
    <div className="bg-white py-16 lg:py-24">
      <div className="container space-y-10">
        <div className="max-w-3xl space-y-4">
          <Link
            href={`/${params.locale}#sister-concerns`}
            className="text-sm font-semibold text-primary"
          >
            ← Back to sister concerns
          </Link>
          <h1 className="font-display text-4xl font-semibold text-secondary">
            {detail.name}
          </h1>
          <p className="text-base text-muted-foreground">{detail.summary}</p>
          {detail.website ? (
            <Link
              href={detail.website}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
            >
              Visit official site →
            </Link>
          ) : null}
        </div>

        {detail.media.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {detail.media.map((item) => (
              <div
                key={item.id}
                className="relative h-64 overflow-hidden rounded-3xl border border-muted/60 shadow-subtle"
              >
                <Image
                  src={item.url}
                  alt={item.altText ?? detail.name}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        ) : null}

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            {body?.intro ? (
              <p className="text-base leading-relaxed text-muted-foreground">
                {body.intro}
              </p>
            ) : null}
            {body?.highlights ? (
              <div>
                <h2 className="font-display text-2xl font-semibold text-secondary">
                  Key highlights
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-secondary/80">
                  {body.highlights.map((highlight, index) => (
                    <li key={`${highlight}-${index}`} className="flex gap-2">
                      <span>•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
          <div className="rounded-3xl bg-muted/20 p-6 shadow-subtle">
            <h3 className="font-display text-xl font-semibold text-secondary">
              Connect with Siraj Group
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Explore how our sister companies collaborate to deliver end-to-end value chains across textiles, shipping, and industrial services.
            </p>
            <Link
              href={`/${params.locale}#contact`}
              className="mt-4 inline-flex items-center justify-center rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              Contact our team
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
