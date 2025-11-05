import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getServiceDetail } from "@/server/services/site-content";

type Props = {
  params: {
    locale: string;
    slug: string;
  };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const detail = await getServiceDetail(params.locale, params.slug);
  if (!detail) {
    return {
      title: "Service",
    };
  }

  return {
    title: detail.name,
    description: detail.summary ?? undefined,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const detail = await getServiceDetail(params.locale, params.slug);

  if (!detail) {
    notFound();
  }

  const body = detail.body as
    | {
        intro?: string;
        capabilities?: string[];
      }
    | undefined;

  return (
    <div className="bg-white py-16 lg:py-24">
      <div className="container space-y-12">
        <div className="max-w-3xl space-y-4">
          <Link
            href={`/${params.locale}#services`}
            className="text-sm font-semibold text-primary"
          >
            ← Back to services
          </Link>
          <h1 className="font-display text-4xl font-semibold text-secondary">
            {detail.name}
          </h1>
          <p className="text-base text-muted-foreground">{detail.summary}</p>
        </div>

        {detail.gallery.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {detail.gallery.map((item) => (
              <div
                key={item.id}
                className="relative h-72 overflow-hidden rounded-3xl border border-muted/60 shadow-subtle"
              >
                <Image
                  src={item.url}
                  alt={item.altText ?? detail.name}
                  fill
                  className="object-cover"
                />
                {item.caption ? (
                  <div className="absolute bottom-0 left-0 right-0 bg-secondary/70 p-3 text-sm text-white">
                    {item.caption}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        ) : null}

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            {body?.intro ? (
              <p className="text-base leading-relaxed text-muted-foreground">
                {body.intro}
              </p>
            ) : null}
            {body?.capabilities ? (
              <div>
                <h2 className="font-display text-2xl font-semibold text-secondary">
                  Core capabilities
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-secondary/80">
                  {body.capabilities.map((capability, index) => (
                    <li key={`${capability}-${index}`} className="flex gap-2">
                      <span>•</span>
                      <span>{capability}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
          <div className="space-y-4 rounded-3xl bg-muted/20 p-6 shadow-subtle">
            <h3 className="font-display text-xl font-semibold text-secondary">
              Request a project evaluation
            </h3>
            <p className="text-sm text-muted-foreground">
              Share your requirements with our engineering team for a tailored solution.
            </p>
            <Link
              href={`/${params.locale}#quote`}
              className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              Request a quote
            </Link>
            {detail.documents.length > 0 ? (
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-secondary">
                  Downloads
                </h4>
                <ul className="space-y-1 text-sm text-primary">
                  {detail.documents.map((doc) => (
                    <li key={doc.id}>
                      <a href={doc.url} target="_blank" rel="noreferrer">
                        {doc.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
